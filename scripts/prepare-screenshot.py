"""Prepares a screenshot for an Our Work card: crops it and saves it as a WebP.

The card draws the browser window, its address bar and the coloured stage in CSS,
so the picture is just the page itself, ideally 16:9 and 1280 pixels wide.

    py -m pip install pillow
    py scripts/prepare-screenshot.py screenshot.png public/assets/img/work-name.webp
    py scripts/prepare-screenshot.py screenshot.png public/assets/img/work-name.webp 0 0 888 500

The four optional numbers crop the screenshot (left, top, right, bottom) first: keep the
top of the page, keep a 16:9 shape, and leave out photos of people. Give a replaced
picture a new file name, because browsers cache images for 30 days, then set image,
imageWidth and imageHeight for the project in src/features/work/examples.ts.
"""
import sys

from PIL import Image

if len(sys.argv) not in (3, 7):
    sys.exit(__doc__)

src, out = sys.argv[1], sys.argv[2]
shot = Image.open(src).convert("RGB")
if len(sys.argv) == 7:
    shot = shot.crop(tuple(int(value) for value in sys.argv[3:7]))
if shot.width > 1280:
    shot = shot.resize((1280, round(shot.height * 1280 / shot.width)), Image.LANCZOS)
shot.save(out, "WEBP", quality=86, method=6)
print(out, shot.size)
