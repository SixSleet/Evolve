/**
 * Where players find each other. There is no server for this game: a few public relays pass on short notes to whoever
 * asks for them, and forget them at once. All of them are used at the same time, so one that works is enough. What the
 * notes say is sealed, see room.ts. Once two players are connected, nothing goes through here any more.
 */
import { schnorr } from '@noble/secp256k1';

export const RELAYS: readonly string[] = [
  'wss://offchain.pub', 'wss://relay.snort.social', 'wss://nostr.mom', 'wss://nos.lol', 'wss://relay.primal.net',
  'wss://bucket.coracle.social', 'wss://relay.ditto.pub', 'wss://relay.nostr.net', 'wss://purplerelay.com', 'wss://relay.mostro.network',
];
/** Notes of this kind are passed on and not kept. */
const KIND = 21573;
const LONGEST = 40000;
const hex = (b: Uint8Array): string => Array.from(b, (v) => v.toString(16).padStart(2, '0')).join('');

export class Relays {
  private readonly lines = new Map<string, WebSocket>();
  private readonly tries = new Map<string, number>();
  /** Everybody who writes here has a name for this one time only. */
  private readonly me = schnorr.keygen();
  private readonly had = new Set<string>();
  private alive = true;
  /** What was said last: relays that open a moment later get it as well. */
  private last = { note: '', till: 0 };

  constructor(private readonly topic: string, private readonly heard: (text: string) => void, private readonly changed: () => void = () => {}, urls: readonly string[] = relaysOf()) {
    for (const url of urls) this.reach(url);
  }
  /** How many can be used right now. */
  get open(): number {
    return [...this.lines.values()].filter((s) => s.readyState === WebSocket.OPEN).length;
  }
  private reach(url: string): void {
    if (!this.alive) return;
    let s: WebSocket;
    try {
      s = new WebSocket(url);
    } catch {
      // Not allowed here.
      return;
    }
    this.lines.set(url, s);
    s.onopen = () => {
      this.tries.set(url, 0);
      // The clocks of two computers can be far apart.
      s.send(JSON.stringify(['REQ', 'room', { kinds: [KIND], '#x': [this.topic], since: Math.floor(Date.now() / 1000) - 7200 }]));
      if (Date.now() < this.last.till) s.send(this.last.note);
      this.changed();
    };
    s.onmessage = ({ data }) => this.read(String(data));
    s.onclose = () => {
      const n = this.tries.get(url) ?? 0;
      this.tries.set(url, n + 1);
      this.changed();
      if (this.alive && n < 8) setTimeout(() => this.reach(url), Math.min(60000, 2500 * 2 ** n));
    };
  }
  private read(data: string): void {
    if (!this.alive || data.length > LONGEST * 2) return;
    let m: unknown;
    try {
      m = JSON.parse(data);
    } catch {
      return;
    }
    if (!Array.isArray(m) || m[0] !== 'EVENT') return;
    const e = m[2] as { id?: unknown; content?: unknown } | undefined;
    if (typeof e?.id !== 'string' || typeof e.content !== 'string' || e.content.length > LONGEST || this.had.has(e.id)) return;
    // The same note comes from several of them.
    if (this.had.size > 5000) this.had.clear();
    this.had.add(e.id);
    this.heard(e.content);
  }
  /** Leaves a note at all of them. */
  async say(content: string): Promise<void> {
    const pubkey = hex(this.me.publicKey), created_at = Math.floor(Date.now() / 1000), tags = [['x', this.topic]];
    const id = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify([0, pubkey, created_at, KIND, tags, content]))));
    const sig = hex(await schnorr.signAsync(id, this.me.secretKey)), note = JSON.stringify(['EVENT', { id: hex(id), pubkey, created_at, kind: KIND, tags, content, sig }]);
    this.had.add(hex(id));
    this.last = { note, till: Date.now() + 10000 };
    for (const s of this.lines.values()) if (s.readyState === WebSocket.OPEN) s.send(note);
  }
  close(): void {
    this.alive = false;
    for (const s of this.lines.values()) s.close();
  }
}

/** For tests: other relays than the usual ones. */
export const relaysOf = (): readonly string[] => (globalThis as { __relays?: string[] }).__relays ?? RELAYS;
