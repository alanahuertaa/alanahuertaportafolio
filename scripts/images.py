"""Optimiza las imágenes de content/<proyecto>/ a WebP responsive.

Uso: python3 scripts/images.py
Genera public/media/<proyecto>/<nombre>-<ancho>.webp y src/data/media.json
(con ancho, alto y anchos disponibles de cada imagen).
"""
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "content", ROOT / "public" / "media"
WIDTHS = [640, 1200, 2000]
manifest = {}

for f in sorted(SRC.glob("*/*")):
    if f.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
        continue
    key = f"{f.parent.name}/{f.stem}"
    im = Image.open(f)
    im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
    w, h = im.size
    sizes = [x for x in WIDTHS if x < w] + [min(w, WIDTHS[-1])]
    sizes = sorted(set(sizes))
    (OUT / f.parent.name).mkdir(parents=True, exist_ok=True)
    for sw in sizes:
        r = im if sw == w else im.resize((sw, round(h * sw / w)), Image.LANCZOS)
        q = 92 if key == "site/retrato" else 80  # el retrato, con más calidad
        r.save(OUT / f.parent.name / f"{f.stem}-{sw}.webp", "WEBP", quality=q, method=5)
    manifest[key] = {"w": w, "h": h, "sizes": sizes}

(ROOT / "src" / "data").mkdir(parents=True, exist_ok=True)
(ROOT / "src" / "data" / "media.json").write_text(json.dumps(manifest, indent=1))
print(len(manifest), "imágenes")
