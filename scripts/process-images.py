#!/usr/bin/env python3
"""Optimiza el material visual original de MONACO para producción.

- Los archivos originales viven en source-media/ (no se publican).
- Genera el emblema cromado con transparencia, favicons, imagen Open Graph
  y versiones WebP ligeras (card + alta calidad) de cada prenda.
"""

from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "source-media"
OUT = ROOT / "public" / "images"
DROPS_OUT = OUT / "drops"
DROPS_OUT.mkdir(parents=True, exist_ok=True)


def find_emblem() -> Image.Image:
    src = SOURCE / "logo-monaco.tiff"
    rgb = Image.open(src).convert("RGB")
    gray = rgb.convert("L")
    mask = gray.point(lambda p: 255 if p > 26 else 0)
    bbox = mask.getbbox()
    if not bbox:
        raise SystemExit("No se encontró el emblema en el logo original")
    pad = 26
    left = max(0, bbox[0] - pad)
    top = max(0, bbox[1] - pad)
    right = min(rgb.width, bbox[2] + pad)
    bottom = min(rgb.height, bbox[3] + pad)
    cropped = rgb.crop((left, top, right, bottom))
    cropped.save(SOURCE / "logo-monaco-crop.jpg", quality=92, optimize=True)
    return cropped


def make_transparent_logo(cropped: Image.Image) -> None:
    gray = cropped.convert("L")
    # El fondo negro se vuelve alfa 0; el metal conserva su textura.
    alpha = gray.point(
        lambda p: 0 if p <= 7 else min(255, int(((p - 7) / 248) ** 0.82 * 255))
    )
    bright = cropped.point(lambda p: min(255, int(p * 1.16 + 8)))
    bright.putalpha(alpha)
    bright.save(OUT / "logo-monaco.webp", "WEBP", quality=94, method=6)
    bright.save(OUT / "logo-monaco.png", optimize=True)

    # Favicon: emblema sobre negro absoluto, formato cuadrado.
    icon = Image.new("RGB", (256, 256), "#050505")
    mark = bright.copy()
    mark.thumbnail((228, 228), Image.Resampling.LANCZOS)
    icon.paste(mark, ((256 - mark.width) // 2, (256 - mark.height) // 2), mark)
    icon.save(ROOT / "public" / "favicon.png", optimize=True)
    icon.resize((180, 180), Image.Resampling.LANCZOS).save(
        ROOT / "public" / "apple-touch-icon.png", optimize=True
    )

    # Open Graph 1200 x 630.
    og = Image.new("RGB", (1200, 630), "#050505")
    # Halo radial muy sutil hecho con degradado.
    halo = Image.new("L", (1200, 630), 0)
    hd = halo.load()
    for y in range(630):
        for x in range(1200):
            dx = (x - 600) / 520
            dy = (y - 315) / 250
            v = max(0.0, 1 - (dx * dx + dy * dy))
            hd[x, y] = int(38 * (v ** 2))
    og = Image.composite(Image.new("RGB", (1200, 630), "#D9DCE1"), og, halo)
    logo_og = bright.copy()
    logo_og.thumbnail((760, 380), Image.Resampling.LANCZOS)
    og.paste(logo_og, ((1200 - logo_og.width) // 2, (630 - logo_og.height) // 2), logo_og)
    og.save(ROOT / "public" / "og-image.jpg", quality=90, optimize=True)


def make_drop_versions() -> None:
    originals = sorted((SOURCE / "drops").glob("*.png"))
    if len(originals) != 8:
        raise SystemExit(f"Se esperaban 8 fotos de drops, hay {len(originals)}")
    for index, path in enumerate(originals, start=1):
        slug = f"mnc-{index:02d}"
        image = Image.open(path)
        if image.mode in ("RGBA", "LA", "P"):
            rgba = image.convert("RGBA")
            flat = Image.new("RGBA", rgba.size, "#0E0E10")
            flat.alpha_composite(rgba)
            image = flat.convert("RGB")
        else:
            image = image.convert("RGB")

        large = image.copy()
        large.thumbnail((1400, 1600), Image.Resampling.LANCZOS)
        large.save(DROPS_OUT / f"{slug}.webp", "WEBP", quality=85, method=6)

        small = image.copy()
        small.thumbnail((720, 900), Image.Resampling.LANCZOS)
        small.save(DROPS_OUT / f"{slug}-sm.webp", "WEBP", quality=82, method=6)
        print(f"{slug}: {image.size} -> {large.size} / {small.size}")


def main() -> None:
    if not (SOURCE / "logo-monaco.tiff").exists():
        raise SystemExit("Falta source-media/logo-monaco.tiff")
    cropped = find_emblem()
    make_transparent_logo(cropped)
    make_drop_versions()
    print("Listo. Emblema:", cropped.size)


if __name__ == "__main__":
    main()
