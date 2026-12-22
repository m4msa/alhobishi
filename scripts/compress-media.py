"""
Reusable image optimizer for Al-Hubaishi Shoes Brands (الحبيشي لماركات الأحذية).
Compresses all JPG/JPEG/PNG/WebP images in public/media (and optionally public/og-image.png)
in-place while keeping exact filenames so database & code references never break.

Usage:
  python scripts/compress-media.py
"""
import os
import sys
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
TARGET_DIRS = [ROOT / "public" / "media"]
EXTRA_FILES = [ROOT / "public" / "og-image.png"]

MAX_DIMENSION = 1200  # px (long edge) for product/post images
JPEG_QUALITY = 76
WEBP_QUALITY = 80
SKIP_SMALL_BYTES = 80 * 1024  # Skip files already <= 80 KB


def optimize_image(path: Path) -> tuple[int, int, bool]:
    orig_size = path.stat().st_size
    if orig_size <= SKIP_SMALL_BYTES:
        return orig_size, orig_size, False

    ext = path.suffix.lower()
    if ext not in {".jpg", ".jpeg", ".png", ".webp"}:
        return orig_size, orig_size, False

    try:
        with Image.open(path) as img:
            img = ImageOps.exif_transpose(img)
            w, h = img.size
            resized = False
            if max(w, h) > MAX_DIMENSION:
                img.thumbnail((MAX_DIMENSION, MAX_DIMENSION), Image.Resampling.LANCZOS)
                resized = True

            tmp_path = path.with_suffix(path.suffix + ".opt.tmp")
            if ext in {".jpg", ".jpeg"}:
                if img.mode not in ("RGB", "L"):
                    img = img.convert("RGB")
                img.save(tmp_path, format="JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)
            elif ext == ".webp":
                img.save(tmp_path, format="WEBP", quality=WEBP_QUALITY, method=6)
            elif ext == ".png":
                # Keep PNG format (so filename stays valid), optimize & quantize safely if large
                img.save(tmp_path, format="PNG", optimize=True, compress_level=9)
            else:
                return orig_size, orig_size, False

            new_size = tmp_path.stat().st_size
            # Only replace if smaller (at least 3% saved or resized significantly)
            if new_size < orig_size * 0.97:
                os.replace(tmp_path, path)
                return orig_size, new_size, True
            else:
                tmp_path.unlink(missing_ok=True)
                return orig_size, orig_size, False
    except Exception as exc:
        print(f"  [SKIP] {path.name}: {exc}", file=sys.stderr)
        return orig_size, orig_size, False


def main():
    files = []
    for d in TARGET_DIRS:
        if d.exists():
            files.extend(p for p in d.rglob("*") if p.is_file() and p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"})
    for f in EXTRA_FILES:
        if f.exists():
            files.append(f)

    total_before = 0
    total_after = 0
    optimized_count = 0

    for p in sorted(files):
        before, after, changed = optimize_image(p)
        total_before += before
        total_after += after
        if changed:
            optimized_count += 1

    saved = total_before - total_after
    pct = (saved / total_before * 100) if total_before else 0
    print(f"Scanned: {len(files)} images")
    print(f"Optimized: {optimized_count} images")
    print(f"Before: {total_before / (1024 * 1024):.2f} MB")
    print(f"After:  {total_after / (1024 * 1024):.2f} MB")
    print(f"Saved:  {saved / (1024 * 1024):.2f} MB ({pct:.1f}%)")


if __name__ == "__main__":
    main()
