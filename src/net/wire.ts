/**
 * A line to one other player. What goes in on one side comes out on the other, whole and in order.
 */
export interface Wire {
  /** Anything that can be written as JSON. */
  send(message: unknown): void;
  close(): void;
  /** Called for everything that arrives. */
  heard: (message: unknown) => void;
  /** Called once, when the line is dead for whatever reason. */
  ended: () => void;
  readonly open: boolean;
}

/** Longest text that goes as it is, and the size of the pieces in which longer ones travel. Every browser can take these. */
const SHORT = 4000, PIECE = 15000;
/** Nothing that is ever sent is as long as this: all that has piled up, one message on its way, and the same unpacked. */
const PILE = 12e6, LONGEST = 6e6, UNPACKED = 30e6;

async function through(data: Uint8Array<ArrayBuffer>, by: CompressionStream | DecompressionStream): Promise<Uint8Array<ArrayBuffer>> {
  const w = by.writable.getWriter(), parts: Uint8Array[] = [], r = (by.readable as ReadableStream<Uint8Array>).getReader();
  void w.write(data).catch(() => {});
  void w.close().catch(() => {});
  let n = 0;
  for (;;) {
    const { done, value } = await r.read();
    if (done) break;
    parts.push(value);
    if ((n += value.length) > UNPACKED) throw new Error('too long');
  }
  return joined(parts, n);
}
function joined(parts: readonly Uint8Array[], n = parts.reduce((s, p) => s + p.length, 0)): Uint8Array<ArrayBuffer> {
  const all = new Uint8Array(n);
  let at = 0;
  for (const p of parts) {
    all.set(p, at);
    at += p.length;
  }
  return all;
}

/** A line over the data channel of a direct connection. `hang`: gives the connection up. */
export function overChannel(dc: RTCDataChannel, hang: () => void): Wire {
  let sending = Promise.resolve(), hearing = Promise.resolve(), open = true, parts: Uint8Array[] = [], size = 0;
  const end = () => {
    if (!open) return;
    open = false;
    hang();
    wire.ended();
  };
  const after = (p: Promise<void>, f: () => void | Promise<void>) => p.then(() => (open ? f() : undefined)).catch(end);
  const wire: Wire = {
    heard: () => {},
    ended: () => {},
    get open() {
      return open;
    },
    send(message) {
      const text = JSON.stringify(message);
      sending = after(sending, async () => {
        if (dc.bufferedAmount > PILE) return end();
        if (text.length < SHORT) return dc.send(text);
        const data = await through(new TextEncoder().encode(text), new CompressionStream('deflate-raw'));
        for (let at = 0; at < data.length; at += PIECE) {
          // The first byte says whether this is the last piece.
          const part = data.subarray(at, at + PIECE), out = new Uint8Array(part.length + 1);
          out[0] = Number(at + PIECE >= data.length);
          out.set(part, 1);
          dc.send(out);
        }
      });
    },
    close() {
      // What was said last still has to get through.
      sending = after(sending, () => void setTimeout(end, 250));
    },
  };
  dc.binaryType = 'arraybuffer';
  dc.addEventListener('message', ({ data }: MessageEvent<string | ArrayBuffer>) => {
    if (!open) return;
    if (typeof data === 'string') {
      hearing = after(hearing, () => wire.heard(JSON.parse(data)));
      return;
    }
    const part = new Uint8Array(data);
    if (!part.length || (size += part.length) > LONGEST) return end();
    parts.push(part.subarray(1));
    if (!part[0]) return;
    const all = joined(parts);
    [parts, size] = [[], 0];
    hearing = after(hearing, async () => wire.heard(JSON.parse(new TextDecoder().decode(await through(all, new DecompressionStream('deflate-raw'))))));
  });
  dc.addEventListener('close', end);
  dc.addEventListener('error', end);
  return wire;
}

/** Two ends of a line inside one program, for tests. `post`: when what is sent arrives. */
export function pair(post: (arrive: () => void) => void = queueMicrotask): [Wire, Wire] {
  let open = true;
  const end = (other: () => Wire): Wire => ({
    heard: () => {},
    ended: () => {},
    get open() {
      return open;
    },
    send(message) {
      const text = JSON.stringify(message);
      if (open) post(() => open && other().heard(JSON.parse(text)));
    },
    // What was said last still gets through.
    close: () => post(() => {
      if (!open) return;
      open = false;
      a.ended();
      b.ended();
    }),
  });
  const a: Wire = end(() => b), b: Wire = end(() => a);
  return [a, b];
}
