/**
 * The download page of the PC version. GitHub takes no file as large as the installer, so `desktop/pack.mjs` cuts it
 * into parts and lists them in setup.json. Here they are fetched, checked and put together again.
 */
(() => {
  const $ = (id) => document.getElementById(id), root = document.documentElement;
  const TEXT = {
    en: { none: 'Right now there is nothing to download here.', get: (n) => `Download (${n} MB)`, version: (v) => `Version ${v}, for Windows 10 and 11 (64-bit)`, come: (a, b) => `${a} of ${b} MB`, whole: 'Complete', broke: 'The download broke off. Check your connection and try again.' },
    it: { none: "Al momento qui non c'è nulla da scaricare.", get: (n) => `Scarica (${n} MB)`, version: (v) => `Versione ${v}, per Windows 10 e 11 (64 bit)`, come: (a, b) => `${a} MB su ${b}`, whole: 'Completato', broke: 'Il download si è interrotto. Controlla la connessione e riprova.' },
  };
  // The same choice as in the game.
  const kept = (() => { try { return localStorage.getItem('evolve.lang.v1'); } catch { return null; } })();
  let lang = kept === 'it' || kept === 'en' ? kept : /^it/i.test(navigator.language) ? 'it' : 'en', setup = null, now = (t) => '';
  const mega = (bytes) => Math.round(bytes / 1e6).toLocaleString(lang);
  function draw() {
    root.lang = lang;
    document.title = lang === 'it' ? 'Evolve per PC' : 'Evolve for PC';
    for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    if (setup) $('get').textContent = TEXT[lang].get(mega(setup.size));
    $('state').textContent = now(TEXT[lang]);
  }
  const tell = (what) => { now = what; draw(); };
  for (const b of document.querySelectorAll('[data-lang]')) b.addEventListener('click', () => { lang = b.dataset.lang; draw(); });

  // The ages, as high as they were long (millions of years ago, colours of the International Commission on Stratigraphy).
  const AGES = [[0, '#F9F97F'], [66, '#7FC64E'], [145, '#34B2C9'], [201, '#812B92'], [252, '#F04028'], [299, '#67A599'], [359, '#CB8C37'], [419, '#B3E1B6'], [443, '#009270'], [485, '#7FA056'], [539, '#FED96A'], [1000, '#FDB462'], [1600, '#F74370'], [2500, '#F0047F'], [4031, '#AE027E'], [4567, '']];
  document.querySelector('.column').append(...AGES.slice(0, -1).map(([from, colour], i) => { const b = document.createElement('b'); b.style.cssText = `flex:${AGES[i + 1][0] - from} 0 0;background:${colour}`; return b; }));
  $('other').hidden = /Windows/.test(navigator.userAgent);

  const hex = (sum) => [...new Uint8Array(sum)].map((b) => b.toString(16).padStart(2, '0')).join('');
  /** One part, checked. Three tries, since one lost connection should not cost everything. */
  async function part(p, came) {
    for (let left = 2; ; left--) {
      let got = 0;
      try {
        const answer = await fetch(p.file), chunks = [];
        if (!answer.ok) throw new Error(`${p.file}: ${answer.status}`);
        for (let from = answer.body.getReader(), next = await from.read(); !next.done; next = await from.read()) {
          chunks.push(next.value);
          got += next.value.length;
          came(next.value.length);
        }
        const all = new Blob(chunks);
        if (hex(await crypto.subtle.digest('SHA-256', await all.arrayBuffer())) !== p.sum) throw new Error(`${p.file} arrived damaged`);
        return all;
      } catch (e) {
        came(-got);
        if (!left) throw e;
        await new Promise((go) => setTimeout(go, 1500));
      }
    }
  }
  async function load() {
    let got = 0;
    const bar = $('bar'), came = (bytes) => {
      got += bytes;
      bar.value = got / setup.size;
      tell((t) => t.come(mega(got), mega(setup.size)));
    };
    $('get').disabled = true;
    $('done').hidden = true;
    bar.hidden = false;
    came(0);
    try {
      const parts = [];
      for (const p of setup.parts) parts.push(await part(p, came));
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob(parts, { type: 'application/octet-stream' }));
      link.download = setup.name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 600000);
      tell((t) => t.whole);
      $('done').hidden = false;
    } catch (e) {
      console.error(e);
      tell((t) => t.broke);
    }
    bar.hidden = true;
    $('get').disabled = false;
  }
  $('get').addEventListener('click', load);
  // While it is loading, leaving the page would throw everything away.
  addEventListener('beforeunload', (e) => !$('bar').hidden && e.preventDefault());

  draw();
  fetch('setup.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null).then((s) => {
    setup = s;
    $('get').disabled = !s;
    tell((t) => (s ? t.version(s.version) : t.none));
  });
})();
