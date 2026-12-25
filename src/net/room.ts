/**
 * The code of a room. Whoever knows it can find the room and read what is said at its door, and nobody else: the
 * place where the players meet and the key to what they write there both come from it.
 */

/** Without letters and digits that look alike. */
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', LENGTH = 8;

export function newCode(): string {
  let code = '';
  while (code.length < LENGTH) {
    // Every letter is equally likely: 248 = 8 × 31.
    const [v] = crypto.getRandomValues(new Uint8Array(1));
    if (v! < LETTERS.length * 8) code += LETTERS[v! % LETTERS.length];
  }
  return code;
}
/** What somebody has typed or pasted, a whole link as well. Null: that is no code. */
export function readCode(text: string): string | null {
  const code = (/[#&]join=([^&\s]+)/.exec(text)?.[1] ?? text).toUpperCase().replace(/[\s-]/g, '');
  return code.length === LENGTH && [...code].every((c) => LETTERS.includes(c)) ? code : null;
}
/** In two halves, which is easier to read out. */
export const showCode = (code: string): string => `${code.slice(0, 4)}-${code.slice(4)}`;

export interface Meeting {
  /** Where to meet. It says nothing about the code. */
  topic: string;
  seal(message: unknown): Promise<string>;
  /** Null: it was not for this room. */
  unseal(text: string): Promise<unknown>;
}
const hex = (b: Uint8Array): string => Array.from(b, (v) => v.toString(16).padStart(2, '0')).join('');
/** Trying out codes should take long. */
const ROUNDS = 200000;

export async function meetingOf(code: string): Promise<Meeting> {
  const text = new TextEncoder(), from = await crypto.subtle.importKey('raw', text.encode(code), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: text.encode('evolve room 1'), iterations: ROUNDS }, from, 384));
  const key = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
  return {
    topic: hex(bits.slice(32)),
    async seal(message) {
      const iv = crypto.getRandomValues(new Uint8Array(12)), sealed = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, text.encode(JSON.stringify(message))));
      return btoa(String.fromCharCode(...iv, ...sealed));
    },
    async unseal(sealed) {
      try {
        const all = Uint8Array.from(atob(sealed), (c) => c.charCodeAt(0));
        return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(0, 12) }, key, all.slice(12)))) as unknown;
      } catch {
        return null;
      }
    },
  };
}
