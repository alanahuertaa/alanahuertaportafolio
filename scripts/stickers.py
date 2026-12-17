"""Genera los stickers del mapa reverso de Click Paulista a partir de tu PDF.

Entradas (content/click-paulista/):
  creativo-03.*          mapa reverso con las siluetas blancas
  stickers-arte.png      página 1 de stickers.pdf (arte, fondo transparente)
  stickers-corte.png     página 2 de stickers.pdf (líneas de corte)
  Para regenerarlas:  pdftocairo -png -transp -r 150 -f 1 -l 1 stickers.pdf arte
                      pdftocairo -png -transp -r 150 -f 2 -l 2 stickers.pdf corte
Salida: public/stickers/*.webp + src/data/stickers.json
Cada sticker se empareja automáticamente con su silueta del mapa por forma.
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
from scipy.optimize import linear_sum_assignment

ROOT = Path(__file__).resolve().parent.parent
DIR = ROOT / "content" / "click-paulista"
OUT = ROOT / "public" / "stickers"
OUT.mkdir(parents=True, exist_ok=True)
CUT_SHIFT = (-16, -72)  # el corte viene desplazado respecto al arte (x, y en px a 150 ppp)
EXPAND = 3              # px del mapa que el sticker sobresale de su silueta

src = Image.open(next(DIR.glob("creativo-03.*"))).convert("RGB")
im = np.array(src).astype(int)
H, W, _ = im.shape
mx, mn = im.max(2), im.min(2)
sat = mx - mn

# 1. Siluetas blancas del mapa
lab, _ = ndimage.label(mn > 238)
slots = []
for i, sl in enumerate(ndimage.find_objects(lab)):
    m = lab[sl] == i + 1
    if m.sum() >= 500:
        slots.append((sl, ndimage.binary_fill_holes(ndimage.binary_closing(m, iterations=3))))
slots.sort(key=lambda s: (s[0][0].start // 120, s[0][1].start))

# 2. Stickers del PDF: arte + forma de corte
art = Image.open(DIR / "stickers-arte.png").convert("RGBA")
cut = np.array(Image.open(DIR / "stickers-corte.png").convert("RGBA"))[..., 3] > 60
cut = np.roll(np.roll(cut, CUT_SHIFT[1], 0), CUT_SHIFT[0], 1)
cut = ndimage.binary_fill_holes(ndimage.binary_closing(cut, iterations=2))
labc, _ = ndimage.label(cut)
stk = [(sl, labc[sl] == i + 1) for i, sl in enumerate(ndimage.find_objects(labc)) if (labc[sl] == i + 1).sum() > 2000]
assert len(stk) == len(slots), (len(stk), len(slots))

# 3. Emparejar por forma (IoU + proporción)
def norm(m):
    return np.array(Image.fromarray((m * 255).astype("uint8")).resize((48, 48), Image.BILINEAR)) / 255.0
cost = np.zeros((len(stk), len(slots)))
for a, (_, ma) in enumerate(stk):
    na, ra = norm(ma), ma.shape[1] / ma.shape[0]
    for b, (_, mb) in enumerate(slots):
        nb, rb = norm(mb), mb.shape[1] / mb.shape[0]
        cost[a, b] = 1 - np.minimum(na, nb).sum() / np.maximum(na, nb).sum() + abs(np.log(ra / rb))
rows, cols = linear_sum_assignment(cost)
slot_to_stk = {int(b): int(a) for a, b in zip(rows, cols)}

def alpha_img(mask, color):
    img = Image.new("RGBA", (mask.shape[1], mask.shape[0]), color)
    img.putalpha(Image.fromarray((mask * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(0.7)))
    return img

# 4. Stickers (blanco + arte recortado a su forma) y huecos en la hoja
data = {"map": {"w": W, "h": H}, "stickers": []}
for k, (sl, _) in enumerate(slots):
    ssl, smask = stk[slot_to_stk[k]]
    y, x = ssl
    box = (x.start, y.start, x.stop, y.stop)
    piece = alpha_img(smask, "#ffffff")
    a = art.crop(box)
    clip = Image.fromarray((smask * 255).astype("uint8"))
    a.putalpha(Image.fromarray(np.minimum(np.array(a.split()[3]), np.array(clip))))
    piece.alpha_composite(a)
    piece.save(OUT / f"s{k + 1:02d}.webp", "WEBP", quality=92)
    # Hueco en la hoja blanca: papel protector gris claro con su línea de corte
    hole = alpha_img(smask, "#ece6e1")
    ring = smask & ~ndimage.binary_erosion(smask, iterations=3)
    hole.alpha_composite(alpha_img(ring, "#d4c8c0"))
    hole.save(OUT / f"h{k + 1:02d}.webp", "WEBP", quality=90)
    sy, sx = slots[k][0]
    data["stickers"].append({
        "id": f"s{k + 1:02d}",
        "x": int(sx.start - EXPAND), "y": int(sy.start - EXPAND),
        "w": int(sx.stop - sx.start + 2 * EXPAND), "h": int(sy.stop - sy.start + 2 * EXPAND),
    })

(ROOT / "src" / "data" / "stickers.json").write_text(json.dumps(data, indent=1))
print(len(slots), "stickers emparejados")
