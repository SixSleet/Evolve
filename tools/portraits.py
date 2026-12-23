"""Cuts the pictures of tools/portraits.mjs to squares and puts them on one sheet, in the order of the body plans: python3 tools/portraits.py <folder>"""
import pathlib
import sys

from PIL import Image

# Middle of the body and half the side of the square, in pixels of the picture.
CUTS = {
    'luca': (356, 430, 290), 'archaeon': (384, 430, 290), 'cyano': (370, 440, 230), 'protist': (318, 478, 238),
    'alga': (376, 400, 290), 'animal': (396, 428, 215), 'chordate': (388, 460, 232), 'arthropod': (370, 430, 262),
    'fish': (395, 500, 218), 'scorpion': (345, 440, 245), 'tetrapod': (302, 438, 280), 'arachnid': (356, 488, 230),
}
SIDE = 512
here = pathlib.Path(sys.argv[1])
sheet = Image.new('RGB', (4 * SIDE, 3 * SIDE))
for i, (name, (x, y, r)) in enumerate(CUTS.items()):
    cut = Image.open(here / f'{name}.png').convert('RGB').crop((x - r, y - r, x + r, y + r)).resize((SIDE, SIDE), Image.LANCZOS)
    sheet.paste(cut, (i % 4 * SIDE, i // 4 * SIDE))
sheet.save(pathlib.Path(__file__).parent.parent / 'src/ui/web/forms.webp', quality=84, method=6)
