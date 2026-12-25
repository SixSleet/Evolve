/**
 * Stands in for the public relays on this machine, so that a test needs no internet: it passes notes on to whoever
 * asked for them and keeps nothing. It knows just as much of websockets as that takes.
 */
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';

const frame = (text) => {
  const b = Buffer.from(text), head = b.length < 126 ? Buffer.from([0x81, b.length]) : Buffer.from([0x81, 126, b.length >> 8, b.length & 255]);
  return Buffer.concat([head, b]);
};
export async function relay() {
  /** Who listens, and what for. */
  const lines = new Map(), server = createServer((_, res) => res.end());
  let passed = 0;
  const heard = (sock, [what, a, filter]) => {
    if (what === 'REQ') return lines.get(sock).push({ id: a, filter });
    if (what !== 'EVENT') return;
    passed++;
    const topic = a.tags.find((t) => t[0] === 'x')?.[1];
    sock.write(frame(JSON.stringify(['OK', a.id, true, ''])));
    for (const [to, asked] of lines) for (const { id, filter } of asked) if (filter.kinds.includes(a.kind) && filter['#x'].includes(topic)) to.write(frame(JSON.stringify(['EVENT', id, a])));
  };
  server.on('upgrade', (req, sock) => {
    const accept = createHash('sha1').update(`${req.headers['sec-websocket-key']}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`).digest('base64');
    sock.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`);
    lines.set(sock, []);
    sock.on('error', () => {});
    sock.on('close', () => lines.delete(sock));
    let buf = Buffer.alloc(0), parts = [];
    sock.on('data', (d) => {
      buf = Buffer.concat([buf, d]);
      while (buf.length > 1) {
        const short = buf[1] & 127, at = short === 126 ? 4 : short === 127 ? 10 : 2;
        if (buf.length < at + 4) return;
        const n = short === 126 ? buf.readUInt16BE(2) : short === 127 ? Number(buf.readBigUInt64BE(2)) : short, all = at + 4 + n;
        if (buf.length < all) return;
        const last = buf[0] & 128, kind = buf[0] & 15, mask = buf.subarray(at, at + 4), body = Buffer.from(buf.subarray(at + 4, all).map((v, i) => v ^ mask[i & 3]));
        buf = buf.subarray(all);
        if (kind === 8) return void sock.end(Buffer.from([0x88, 0]));
        if (kind > 2) continue;
        parts.push(body);
        if (!last) continue;
        heard(sock, JSON.parse(Buffer.concat(parts).toString()));
        parts = [];
      }
    });
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  return {
    url: `ws://127.0.0.1:${server.address().port}`,
    get passed() { return passed; },
    close: () => {
      for (const s of lines.keys()) s.destroy();
      server.close();
    },
  };
}
