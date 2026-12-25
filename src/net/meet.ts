/**
 * How players get into a room: whoever opened it waits at the door, the others knock. Both leave sealed notes at the
 * public relays (relays.ts) until they are connected directly (peer.ts).
 */
import { call, pickUp, type Line } from './peer';
import { Relays } from './relays';
import { meetingOf, type Meeting } from './room';
import type { Wire } from './wire';

/** Why somebody is not let in. */
export type No = 'full' | 'version';
export interface Hello {
  /** Known only to this player and the host: with it somebody who lost the connection gets their own colony back. */
  id: string;
  /** The rules that they play by. Only equal ones give equal worlds. */
  rules: string;
}
const word = (v: unknown, most: number): v is string => typeof v === 'string' && v.length > 0 && v.length <= most;

/** The door of a room, open for as long as the room is. */
export class Door {
  private relays: Relays | null = null;
  private readonly calls = new Map<string, { offer: string; line: Promise<Line | null>; note: Promise<string | null> }>();
  private shut = false;

  /** `ask`: whether somebody may come in. `come`: they are in. `reached`: how many relays there are. */
  constructor(code: string, private readonly ask: (h: Hello) => No | null, private readonly come: (w: Wire, h: Hello) => void, private readonly reached: (n: number) => void) {
    void meetingOf(code).then((m) => {
      if (this.shut) return;
      const r: Relays = (this.relays = new Relays(m.topic, (t) => void this.note(m, r, t), () => this.reached(r.open)));
    });
  }
  private async note(m: Meeting, relays: Relays, text: string): Promise<void> {
    const n = (await m.unseal(text)) as { to?: unknown; id?: unknown; rules?: unknown; offer?: unknown } | null;
    if (this.shut || n?.to !== 'host' || !word(n.id, 60) || !word(n.rules, 60) || !word(n.offer, 20000)) return;
    const { id, rules, offer } = n, no = this.ask({ id, rules });
    if (no) return relays.say(await m.seal({ to: id, no }));
    let c = this.calls.get(id);
    if (c?.offer !== offer) {
      // They try again, or somebody new is there. Somebody who knows the code could knock without end.
      void c?.line.then((l) => l?.drop());
      if (!c && this.calls.size > 11) return;
      const line = pickUp(offer).catch(() => null), made = { offer, line, note: line.then((l) => l && m.seal({ to: id, for: tail(offer), answer: l.text })) };
      this.calls.set(id, (c = made));
      void line.then((l) => l?.wire.then((w) => {
        if (this.shut) return w.close();
        if (this.calls.get(id) === made) this.calls.delete(id);
        this.come(w, { id, rules });
      }, () => this.calls.get(id) === made && this.calls.delete(id)));
    }
    const answer = await c!.note;
    if (answer && !this.shut) await relays.say(answer);
  }
  close(): void {
    this.shut = true;
    this.relays?.close();
    for (const c of this.calls.values()) void c.line.then((l) => l?.drop());
    this.calls.clear();
  }
}
/** Which of several offers an answer is for. */
const tail = (offer: string): string => `${offer.length}:${/a=ice-ufrag:(\S+)/.exec(offer)?.[1] ?? ''}`;

export type Knock =
  /** On the way to the relays, waiting for somebody to open, and connecting. */
  | 'relays' | 'waiting' | 'connecting';
/** No relay can be reached, somebody said no, or the two computers cannot reach each other. */
export type Failed = 'offline' | 'blocked' | No;
export class Refused extends Error {
  constructor(readonly why: Failed) {
    super(why);
  }
}
const AGAIN = 3500, TRIES = 3, OFFLINE = 15000;

/** Knocks until somebody opens. `stop` ends it. */
export async function knock(code: string, hello: Hello, tell: (s: Knock) => void, stop: AbortSignal): Promise<Wire> {
  const m = await meetingOf(code);
  stop.throwIfAborted();
  tell('relays');
  return new Promise<Wire>((done, fail) => {
    let line: Awaited<ReturnType<typeof call>> | null = null, tries = 0, over = false, answered = false, found = false;
    const began = Date.now(), relays: Relays = new Relays(m.topic, (t) => void hear(t), () => {
      if (relays.open && !found && !over) tell('waiting');
      found ||= !!relays.open;
    });
    const end = (f: () => void) => {
      if (over) return;
      over = true;
      clearInterval(timer);
      relays.close();
      f();
    };
    const no = (why: Failed) => end(() => {
      line?.drop();
      fail(new Refused(why));
    });
    const again = async () => {
      if (line && !answered && !over) await relays.say(await m.seal({ to: 'host', ...hello, offer: line.text }));
      if (!relays.open && !answered && Date.now() - began > OFFLINE) no('offline');
    };
    const ring = async () => {
      answered = false;
      const l = (line = await call());
      if (over) return l.drop();
      l.wire.then((w) => end(() => done(w)), () => {
        if (over || line !== l) return;
        if (++tries >= TRIES) no('blocked');
        else void ring();
      });
      void again();
    };
    const hear = async (text: string) => {
      const n = (await m.unseal(text)) as { to?: unknown; no?: unknown; for?: unknown; answer?: unknown } | null;
      if (over || n?.to !== hello.id) return;
      if (n.no === 'full' || n.no === 'version') return no(n.no);
      if (!line || answered || !word(n.answer, 20000) || n.for !== tail(line.text)) return;
      answered = true;
      tell('connecting');
      await line.answered(n.answer).catch(() => line?.drop());
    };
    const timer = setInterval(() => void again(), AGAIN);
    stop.addEventListener('abort', () => end(() => {
      line?.drop();
      fail(new DOMException('stopped', 'AbortError'));
    }));
    void ring().catch(() => no('blocked'));
  });
}
