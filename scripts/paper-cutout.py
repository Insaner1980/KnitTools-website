"""Lisää läpinäkyvätaustaiseen kuvaan käsin leikatun paperireunuksen.

Reunus myötäilee kuvan ääriviivaa väljästi (pienet yksityiskohdat, kuten
hiukset tai langanpäät, pyöristyvät pois), ja sen leveys vaihtelee hieman,
jotta reuna näyttää saksilla leikatulta. Väri on sivuston paperia vaaleampi
kerma, ei puhdas valkoinen.

Käyttö:
    python scripts/paper-cutout.py LÄHDE KOHDE [--border 0.035] [--open-bottom]

--border on reunuksen leveys suhteessa kuvan pidempään sivuun.
--open-bottom jättää alareunan auki kuville, jotka on rajattu alareunasta
(esim. henkilökuva, joka seisoo otsikko-osion alareunaa vasten).
"""

import argparse

import numpy as np
from PIL import Image, ImageFilter

# Reunuksen kerma: sivuston --paper (#F4EAD9) vaaleampana
PAPER = (251, 246, 236)


def cutout(src: str, dst: str, border: float, open_bottom: bool, seed: int) -> None:
    im = Image.open(src).convert("RGBA")
    w, h = im.size
    r = max(4, round(max(w, h) * border))
    pad = r * 3

    # Kangas laajenee, jotta reunus mahtuu; auki jäävä alareuna ei laajene
    cw, ch = w + 2 * pad, h + pad + (0 if open_bottom else pad)
    canvas = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
    canvas.paste(im, (pad, pad))

    alpha = np.asarray(canvas.getchannel("A"), dtype=np.float32) / 255
    mask = Image.fromarray(((alpha > 0.5) * 255).astype(np.uint8))

    # Sumennus + kynnys laajentaa muotoa ja pyöristää sen kulmat
    spread = np.asarray(
        mask.filter(ImageFilter.GaussianBlur(r * 0.75)), dtype=np.float32
    ) / 255

    # Hidas satunnaiskenttä vaihtelee kynnystä: reunuksen leveys elää
    rng = np.random.default_rng(seed)
    noise = Image.fromarray(
        (rng.random((ch, cw)) * 255).astype(np.uint8)
    ).filter(ImageFilter.GaussianBlur(r * 2.2))
    noise_arr = np.asarray(noise, dtype=np.float32) / 255
    noise_arr = (noise_arr - noise_arr.mean()) / (noise_arr.std() + 1e-6)

    threshold = np.clip(0.06 + noise_arr * 0.02, 0.025, 0.2)
    paper_mask = (spread > threshold) | (alpha > 0.5)

    # Toinen sumennus + kynnys tasoittaa piikit ja poistaa irtonaiset
    # pisarat; viimeinen kevyt sumennus antialiasoi leikkausreunan
    smooth = Image.fromarray((paper_mask * 255).astype(np.uint8)).filter(
        ImageFilter.GaussianBlur(r * 0.35)
    )
    paper_alpha = smooth.point(lambda v: 255 if v >= 128 else 0).filter(
        ImageFilter.GaussianBlur(0.8)
    )

    out = Image.new("RGBA", (cw, ch), PAPER + (0,))
    out.putalpha(paper_alpha)
    out = Image.alpha_composite(out, canvas)

    # Rajaa tyhjä tila pois
    bbox = out.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    if bbox:
        if open_bottom:
            bbox = (bbox[0], bbox[1], bbox[2], ch)
        out = out.crop(bbox)

    out.save(dst, "WEBP", quality=88, method=6)
    print(f"{dst}: {out.size[0]}x{out.size[1]}")


def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("src")
    p.add_argument("dst")
    p.add_argument("--border", type=float, default=0.035)
    p.add_argument("--open-bottom", action="store_true")
    p.add_argument("--seed", type=int, default=7)
    a = p.parse_args()
    cutout(a.src, a.dst, a.border, a.open_bottom, a.seed)


if __name__ == "__main__":
    main()
