"""Crop only (no content edits). usage: crop.py IN OUT x y w h"""
import sys
from PIL import Image
i, o, x, y, w, h = sys.argv[1], sys.argv[2], *map(int, sys.argv[3:7])
im = Image.open(i); im.crop((max(0, x), max(0, y), min(im.width, x + w), min(im.height, y + h))).save(o); print(o, min(im.width, x + w) - max(0, x), min(im.height, y + h) - max(0, y))
