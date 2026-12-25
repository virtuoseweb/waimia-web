"""Polices statiques de l'image de partage (src/lib/pdf/fonts/*.ttf, lues par src/lib/og-image.ts), à partir
des WOFF2 du site. Les rapports PDF n'en ont plus besoin : leur police est dans packages/papier/pdf/polices/.

Pourquoi : fontkit attend des TTF, et Inter Tight est variable (axe wght). On fige donc la graisse utile en TTF.
Hors ligne, une seule fois ; les TTF produits sont commités, puis
`node scripts/gen-pdf-assets.mjs` les encode dans src/lib/pdf/assets.generated.ts.

Reproduire (venv jetable) :
  python3 -m venv /tmp/ftvenv && /tmp/ftvenv/bin/pip install fonttools==4.60.1 brotli
  /tmp/ftvenv/bin/python scripts/pdf-assets/build-fonts.py
"""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "public" / "fonts"
OUT = ROOT / "src" / "lib" / "pdf" / "fonts"
OUT.mkdir(parents=True, exist_ok=True)

JOBS = [
    ("instrument-serif-regular.woff2", None, "InstrumentSerif-Regular.ttf"),
    ("instrument-serif-italic.woff2", None, "InstrumentSerif-Italic.ttf"),
    ("inter-tight-regular.woff2", 500, "InterTight-Medium.ttf"),
]

for src, wght, out in JOBS:
    font = TTFont(SRC / src)
    if wght is not None:
        font = instancer.instantiateVariableFont(font, {"wght": wght}, updateFontNames=False)
    font.flavor = None
    font.save(OUT / out)
    print(f"{out}: {(OUT / out).stat().st_size} octets")
