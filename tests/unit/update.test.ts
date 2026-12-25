import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

interface Answer { ok: boolean; status: number; text(): Promise<string>; arrayBuffer(): Promise<Uint8Array> }
const { newest, refresh, sum, tidy } = createRequire(import.meta.url)('../../desktop/update.cjs') as {
  newest(installed: string, fetched: string): string;
  tidy(installed: string, fetched: string): string;
  refresh(installed: string, fetched: string, get: (url: string) => Promise<Answer>): Promise<boolean>;
  sum(data: string | Uint8Array): string;
};
type Files = Record<string, string>;
const PAGE = 'https://sixsleet.github.io/Evolve/pc/game/';
const list = (built: number, files: Files) => JSON.stringify({ built, files: Object.fromEntries(Object.entries(files).map(([f, t]) => [f, sum(t)])) });

describe('the version for the PC', () => {
  let top: string, installed: string, fetched: string, asked: string[];
  const put = (root: string, built: number, files: Files) => {
    for (const [f, t] of Object.entries({ ...files, 'site/files.json': list(built, files) })) {
      mkdirSync(dirname(join(root, f)), { recursive: true });
      writeFileSync(join(root, f), t);
    }
  };
  /** The page as it is online. `broken` files arrive with something else in them. */
  const page = (built: number, files: Files, broken: string[] = []) => (url: string): Promise<Answer> => {
    const name = url.slice(PAGE.length), text = name === 'site/files.json' ? list(built, files) : files[name];
    expect(url.startsWith(PAGE)).toBe(true);
    asked.push(name);
    const data = Buffer.from(broken.includes(name) ? 'half' : (text ?? ''));
    return Promise.resolve({ ok: text !== undefined, status: text === undefined ? 404 : 200, text: () => Promise.resolve(String(data)), arrayBuffer: () => Promise.resolve(data) });
  };
  const old = { 'index.html': 'old page', 'site/a.js': 'a', 'public/rock.webp': 'rock' };
  const fresh = { 'index.html': 'new page', 'site/b.js': 'b', 'public/rock.webp': 'rock' };

  beforeEach(() => {
    top = mkdtempSync(join(tmpdir(), 'evolve-'));
    installed = join(top, 'game');
    fetched = join(top, 'versions');
    asked = [];
    put(installed, 100, old);
  });
  afterEach(() => rmSync(top, { recursive: true, force: true }));

  it('starts with what was installed', () => {
    expect(newest(installed, fetched)).toBe(installed);
  });
  it('fetches a newer version, and only the files that changed', async () => {
    expect(await refresh(installed, fetched, page(200, fresh))).toBe(true);
    expect(asked).toEqual(['site/files.json', 'index.html', 'site/b.js']);
    const now = newest(installed, fetched);
    expect(now).toBe(join(fetched, '200'));
    expect(readFileSync(join(now, 'index.html'), 'utf8')).toBe('new page');
    expect(existsSync(join(now, 'public/rock.webp'))).toBe(false);
  });
  it('leaves everything as it is when there is nothing new', async () => {
    expect(await refresh(installed, fetched, page(100, old))).toBe(false);
    expect(await refresh(installed, fetched, page(50, fresh))).toBe(false);
    expect(existsSync(fetched)).toBe(false);
  });
  it('does not start a version that arrived damaged or in part', async () => {
    await expect(refresh(installed, fetched, page(200, fresh, ['site/b.js']))).rejects.toThrow('damaged');
    expect(newest(installed, fetched)).toBe(installed);
    expect(tidy(installed, fetched)).toBe(installed);
    expect(readdirSync(fetched)).toEqual([]);
  });
  it('takes what it can from the version before, and throws that away at the next start', async () => {
    await refresh(installed, fetched, page(200, fresh));
    asked = [];
    await refresh(installed, fetched, page(300, { ...fresh, 'index.html': 'newest page' }));
    expect(asked).toEqual(['site/files.json', 'index.html']);
    expect(tidy(installed, fetched)).toBe(join(fetched, '300'));
    expect(readdirSync(fetched)).toEqual(['300']);
    expect(readFileSync(join(fetched, '300/site/b.js'), 'utf8')).toBe('b');
  });
  it('stays inside its folder, whatever the list says', async () => {
    await refresh(installed, fetched, page(200, { ...fresh, '../../outside.txt': 'x' }));
    expect(existsSync(join(top, 'outside.txt'))).toBe(false);
    expect(asked).not.toContain('../../outside.txt');
  });
  it('goes back to what was installed when that is newer', async () => {
    await refresh(installed, fetched, page(200, fresh));
    put(installed, 400, fresh);
    expect(tidy(installed, fetched)).toBe(installed);
    expect(readdirSync(fetched)).toEqual([]);
  });
});
