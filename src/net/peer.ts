/**
 * A direct connection between two players. Everything that the other side has to know goes into one text each way, so
 * that two notes are enough: an offer and an answer.
 */
import { overChannel, type Wire } from './wire';

/** They only tell a computer how it is seen from outside. Nothing of the game goes through them. */
const SERVERS: RTCIceServer[] = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
/** Milliseconds: to find out all addresses, a moment more once the outside one is known, and until two computers have reached each other. */
const FIND = 3000, MORE = 250, REACH = 16000;

export interface Line {
  /** What the other side has to be told. */
  text: string;
  /** The connection, once it stands. It fails if the two cannot reach each other. */
  wire: Promise<Wire>;
  drop(): void;
}

async function addresses(pc: RTCPeerConnection): Promise<string> {
  await new Promise<void>((done) => {
    const all = () => pc.iceGatheringState === 'complete' && done();
    pc.addEventListener('icegatheringstatechange', all);
    pc.addEventListener('icecandidate', ({ candidate }) => {
      if (candidate?.type === 'srflx') setTimeout(done, MORE);
    });
    setTimeout(done, FIND);
    all();
  });
  return pc.localDescription!.sdp;
}
/** Waits until the channel is open. `drop`: gives up, or ends the line if it stands already. */
function opened(pc: RTCPeerConnection, channel: Promise<RTCDataChannel>): { wire: Promise<Wire>; drop(): void } {
  let line: Wire | null = null, give = () => {};
  const wire = new Promise<Wire>((done, fail) => {
    // A connection that is closed on this side tells nobody.
    give = () => {
      if (line?.open) return line.close();
      pc.close();
      fail(new Error('no way through'));
    };
    pc.addEventListener('connectionstatechange', () => (pc.connectionState === 'failed' || pc.connectionState === 'closed') && give());
    void channel.then((c) => {
      const w = overChannel(c, () => pc.close()), go = () => done((line = w));
      if (c.readyState === 'open') go();
      else c.addEventListener('open', go);
    });
  });
  // Whoever is no longer interested need not look at how it failed.
  wire.catch(() => {});
  return { wire, drop: () => give() };
}

/** The one who calls. */
export async function call(): Promise<Line & { answered(text: string): Promise<void> }> {
  const pc = new RTCPeerConnection({ iceServers: SERVERS }), line = opened(pc, Promise.resolve(pc.createDataChannel('evolve')));
  await pc.setLocalDescription(await pc.createOffer());
  return {
    ...line, text: await addresses(pc),
    async answered(sdp) {
      await pc.setRemoteDescription({ type: 'answer', sdp });
      setTimeout(() => pc.connectionState !== 'connected' && line.drop(), REACH);
    },
  };
}
/** The one who is called. */
export async function pickUp(sdp: string): Promise<Line> {
  const pc = new RTCPeerConnection({ iceServers: SERVERS });
  const line = opened(pc, new Promise((done) => pc.addEventListener('datachannel', ({ channel }) => done(channel))));
  try {
    await pc.setRemoteDescription({ type: 'offer', sdp });
    await pc.setLocalDescription(await pc.createAnswer());
  } catch (e) {
    line.drop();
    throw e;
  }
  const text = await addresses(pc);
  setTimeout(() => pc.connectionState !== 'connected' && line.drop(), REACH + 4000);
  return { ...line, text };
}
