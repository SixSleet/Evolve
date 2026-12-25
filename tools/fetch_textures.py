#!/usr/bin/env python3
"""Download CC0 scans from Poly Haven and pack them for the web.

For each texture we ship two WebP files:
  <name>_c.webp  colour in RGB, height in A
  <name>_n.webp  normal.xy in RG (OpenGL convention), roughness in B, occlusion in A
Run: python3 tools/fetch_textures.py [size [names...]]
Size 1024 (the default) goes to assets/tex: these are there first. 2048 goes to assets/tex2 and 4096 to assets/tex4, for
"Detail of the ground". Both are made from the 4K originals.
"""
import io, json, os, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

args = sys.argv[1:]
SIZE = int(args.pop(0)) if args and args[0].isdigit() else 1024
FROM = '1k' if SIZE == 1024 else '4k'
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'assets', {1024: 'tex', 2048: 'tex2', 4096: 'tex4'}[SIZE])
Image.MAX_IMAGE_PIXELS = None
TEXTURES = {
    # id on polyhaven.com       -> what it is used for
    'coral_mud_01': 'vent mineral crust, reef rubble',
    'moon_macro_01': 'fine mineral grain',
    'aerial_beach_01': 'rippled sand',
    'sand_03': 'hard rippled seabed',
    'coral_ground_02': 'reef ground',
    'brown_mud_03': 'wet river mud',
    'damp_beach_sand': 'smooth silt',
}

def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'asset-fetch/1.0'})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()

def pick(files, *names):
    for n in names:
        for key, val in files.items():
            if key.lower() == n and FROM in val:
                f = val[FROM]
                return f.get('jpg') or f.get('png')
    return None

def load(entry, mode):
    im = Image.open(io.BytesIO(get(entry['url'])))
    if im.mode in ('I;16', 'I'):
        im = im.point(lambda v: v / 256).convert('L')
    return im.convert(mode).resize((SIZE, SIZE), Image.LANCZOS)

def pack(name):
    files = json.loads(get(f'https://api.polyhaven.com/files/{name}'))
    with ThreadPoolExecutor(5) as pool:
        jobs = {
            'col': pool.submit(load, pick(files, 'diffuse', 'diff', 'col', 'color'), 'RGB'),
            'nor': pool.submit(load, pick(files, 'nor_gl'), 'RGB'),
            'rough': pool.submit(load, pick(files, 'rough', 'roughness'), 'L'),
        }
        for key, names in (('ao', ('ao',)), ('disp', ('displacement', 'disp'))):
            entry = pick(files, *names)
            if entry:
                jobs[key] = pool.submit(load, entry, 'L')
        m = {k: j.result() for k, j in jobs.items()}
    ao = m.get('ao') or Image.new('L', (SIZE, SIZE), 255)
    disp = m.get('disp') or Image.new('L', (SIZE, SIZE), 128)
    r, g, b = m['col'].split()
    Image.merge('RGBA', (r, g, b, disp)).save(f'{OUT}/{name}_c.webp', quality=80, method=4, exact=True, alpha_quality=75)
    nr, ng, _ = m['nor'].split()
    Image.merge('RGBA', (nr, ng, m['rough'], ao)).save(f'{OUT}/{name}_n.webp', quality=78, method=4, exact=True, alpha_quality=70)
    return name, *(os.path.getsize(f'{OUT}/{name}_{s}.webp') // 1024 for s in 'cn')

os.makedirs(OUT, exist_ok=True)
with ThreadPoolExecutor(4 if SIZE == 1024 else 1) as pool:
    for row in pool.map(pack, args or TEXTURES):
        print(*row, 'KB')
