#!/usr/bin/env python3
"""Zet foto's om naar WebP in meerdere breedtes (voor srcset) en maakt favicon + og-afbeelding.
Gebruik: python3 scripts/fotos.py   (alleen nodig als je nieuwe foto's toevoegt; de uitvoer staat in img/)
Nieuwe foto: zet het bestand in fotos-novas/ en voeg het toe aan NOVAS hieronder."""
import os, sys, json
from PIL import Image, ImageOps
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
IMG = os.path.join(ROOT, 'img')
WIDTHS = [480, 800, 1200]

def save_set(im, name, widths=WIDTHS, q=80):
    im = ImageOps.exif_transpose(im).convert('RGB')
    w0, h0 = im.size
    out = []
    for w in widths:
        if w > w0 and out:  # niet groter maken dan het origineel
            break
        w = min(w, w0)
        h = round(h0 * w / w0)
        im.resize((w, h), Image.LANCZOS).save(os.path.join(IMG, f'{name}-{w}.webp'), 'WEBP', quality=q, method=6)
        out.append((w, h))
    return out

if __name__ == '__main__':
    src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'fotos-novas')
    for f in sorted(os.listdir(src)):
        name, ext = os.path.splitext(f)
        if ext.lower() in ('.jpg', '.jpeg', '.png', '.webp'):
            r = save_set(Image.open(os.path.join(src, f)), name)
            mf = os.path.join(IMG, 'manifest.json')
            m = json.load(open(mf)); m[name] = r; json.dump(m, open(mf, 'w'), indent=1)
            print(name, r)
