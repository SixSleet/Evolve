'use strict';
/**
 * Newer versions of the game come from the folder of the PC version (pc/game), file by file. The browser version plays no
 * part in this. The program itself stays as it was installed.
 * `site/files.json` lists every file of a version with its checksum, and says when it was built.
 */
const fs = require('node:fs'), path = require('node:path'), { createHash } = require('node:crypto');

const PAGE = 'https://sixsleet.github.io/Evolve/pc/game/', LIST = path.join('site', 'files.json');
const read = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
};
const sum = (data) => createHash('sha256').update(data).digest('hex');
/** The list is written last, so a version that has one is complete. */
const built = (root) => Number(read(path.join(root, LIST))?.built) || 0;
const versions = (fetched) => (fs.existsSync(fetched) ? fs.readdirSync(fetched).map((name) => path.join(fetched, name)) : []);

/** The folder with the newest version, of the one that was installed and those that were fetched. */
const newest = (installed, fetched) => versions(fetched).reduce((best, root) => (built(root) > built(best) ? root : best), installed);
/** Throws away whatever was fetched and is not in use: older versions, and what is left of one that never arrived whole. */
function tidy(installed, fetched) {
  const best = newest(installed, fetched);
  for (const root of versions(fetched)) if (root !== best) fs.rmSync(root, { recursive: true, force: true });
  return best;
}

/** Fetches what is new on the page. A file that did not change since the installation is not kept a second time. */
async function refresh(installed, fetched, get) {
  const answer = await get(`${PAGE}site/files.json`);
  if (!answer.ok) return false;
  const text = await answer.text(), list = JSON.parse(text), now = newest(installed, fetched), when = Number(list.built);
  if (!(when > built(now))) return false;
  const own = read(path.join(installed, LIST))?.files ?? {}, had = read(path.join(now, LIST))?.files ?? {}, root = path.join(fetched, String(when));
  for (const [name, check] of Object.entries(list.files)) {
    const file = path.resolve(root, name), before = path.resolve(now, name);
    if (own[name] === check || !file.startsWith(root + path.sep)) continue;
    let data = had[name] === check && fs.existsSync(before) ? fs.readFileSync(before) : null;
    if (!data || sum(data) !== check) {
      const got = await get(PAGE + name);
      if (!got.ok) throw new Error(`${name}: ${got.status}`);
      data = Buffer.from(await got.arrayBuffer());
      if (sum(data) !== check) throw new Error(`${name} arrived damaged`);
    }
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, data);
  }
  fs.mkdirSync(path.join(root, 'site'), { recursive: true });
  fs.writeFileSync(path.join(root, LIST), text);
  return true;
}

module.exports = { newest, read, refresh, sum, tidy };
