"""Score the SIX BEH probe only, not general Arabic readability.
Usage: python scripts/measure-join.py docs/typography/terminal/probe-face-*.png
Inputs are content-only crops, same origin; first 24 rows contain the first line.
An empty ink column anywhere between end strokes proves a discontinuity. The
converse is not true (different strokes may overlap in X without touching).
"""
from itertools import groupby
from pathlib import Path
import sys
from PIL import Image

for arg in sys.argv[1:]:
    with Image.open(arg) as image:
        text = image.convert('L').crop((0, 0, 120, 24))
        for threshold in (50, 75, 100):
            mask = text.point(lambda p: 255 if p > threshold else 0)
            bounds = mask.getbbox()
            if not bounds:
                sys.exit(f'no ink in {arg}')
            occupied = [bool(mask.crop((x, 0, x+1, 24)).getbbox()) for x in range(bounds[0], bounds[2])]
            gaps = [len(list(group)) for ink, group in groupby(occupied) if not ink]
            print(f'{Path(arg).name}: threshold={threshold}, ink_span={len(occupied)}, internal_gap_widths={gaps}')
