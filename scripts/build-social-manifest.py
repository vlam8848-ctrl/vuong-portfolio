#!/usr/bin/env python3
"""Scan assets/works/03-social images and generate synchronized manifests.

Updates:
  - assets/works/03-social/manifest.json (rich gallery + homepage metadata)
  - assets/works-manifest.json["03"] (shared portfolio manifest entry)
"""

from __future__ import annotations

import json
import re
import struct
from pathlib import Path

IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp"}


def get_image_size(path: Path) -> tuple[int, int]:
    """Read natural pixel dimensions (width, height) using stdlib binary parsing."""
    data = path.read_bytes()
    ext = path.suffix.lower()

    if ext == ".png" and len(data) >= 24 and data[:8] == b"\x89PNG\r\n\x1a\n":
        return struct.unpack(">II", data[16:24])

    if ext in {".jpg", ".jpeg"} and data[:2] == b"\xff\xd8":
        idx = 2
        length = len(data)
        while idx < length - 9:
            if data[idx] != 0xFF:
                idx += 1
                continue
            while idx < length and data[idx] == 0xFF:
                idx += 1
            if idx >= length:
                break
            marker = data[idx]
            idx += 1
            if marker in {0xD8, 0xD9} or (0xD0 <= marker <= 0xD7):
                continue
            if idx + 2 > length:
                break
            seg_len = struct.unpack(">H", data[idx : idx + 2])[0]
            if marker in {0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF}:
                h, w = struct.unpack(">HH", data[idx + 3 : idx + 7])
                return int(w), int(h)
            idx += seg_len

    if ext == ".webp" and len(data) >= 30 and data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        chunk = data[12:16]
        if chunk == b"VP8X":
            w = 1 + int.from_bytes(data[24:27], "little")
            h = 1 + int.from_bytes(data[27:30], "little")
            return w, h
        if chunk == b"VP8 " and len(data) >= 30:
            w = struct.unpack("<H", data[26:28])[0] & 0x3FFF
            h = struct.unpack("<H", data[28:30])[0] & 0x3FFF
            return w, h
        if chunk == b"VP8L" and len(data) >= 25:
            bits = struct.unpack("<I", data[21:25])[0]
            return (bits & 0x3FFF) + 1, ((bits >> 14) & 0x3FFF) + 1

    return 1920, 1080


def humanize_filename(filename: str) -> str:
    stem = Path(filename).stem
    words = re.split(r"[-_]+", stem)
    return " ".join(w.upper() if len(w) <= 3 else w.capitalize() for w in words if w)


def infer_categories(filename: str) -> list[str]:
    lower = filename.lower()
    cats: list[str] = []
    if any(k in lower for k in ("album", "series")):
        cats.append("social-album")
    if any(k in lower for k in ("probook", "hp-15", "laptop", "pc", "desktop")):
        cats.append("laptop-pc")
    if any(k in lower for k in ("officejet", "ricoh", "printer", "scanner")):
        cats.append("printer-scanner")
    if any(k in lower for k in ("ddr", "ram", "ssd", "wanbo", "poly", "accessor")):
        cats.append("components-accessories")
    if any(k in lower for k in ("christmas", "noel", "tet", "black-friday", "seasonal")):
        cats.append("seasonal-design")
    if "social-album" not in cats:
        cats.append("digital-posts")
    return cats


def main() -> None:
    repo_root = Path(__file__).resolve().parent.parent
    social_dir = repo_root / "assets" / "works" / "03-social"
    meta_path = social_dir / "metadata.json"
    manifest_path = social_dir / "manifest.json"
    shared_manifest_path = repo_root / "assets" / "works-manifest.json"

    metadata = json.loads(meta_path.read_text(encoding="utf-8"))
    item_meta = metadata.get("items", {})
    category = metadata.get("category", {})

    image_files = sorted(
        [p for p in social_dir.iterdir() if p.is_file() and p.suffix.lower() in IMAGE_EXTS],
        key=lambda p: (item_meta.get(p.name, {}).get("order", 999), p.name.lower()),
    )

    artworks = []
    for p in image_files:
        width, height = get_image_size(p)
        meta = item_meta.get(p.name, {})
        title = meta.get("title") or humanize_filename(p.name)
        subtitle = meta.get("subtitle") or "Social media & digital design"
        brand = meta.get("brand") or "Nguyễn Kim"
        categories = meta.get("categories") or infer_categories(p.name)

        artworks.append(
            {
                "id": p.stem,
                "file": p.name,
                "src": f"assets/works/03-social/{p.name}",
                "title": title,
                "subtitle": subtitle,
                "brand": brand,
                "categories": categories,
                "width": width,
                "height": height,
                "aspectRatio": round(width / height, 4) if height else 1.7778,
            }
        )

    hero_file = category.get("heroImage", "hp-officejet-pro-9730.jpg")
    hero_entry = next((a for a in artworks if a["file"] == hero_file), artworks[0] if artworks else None)

    manifest = {
        "schemaVersion": 1,
        "category": {
            **category,
            "heroSrc": hero_entry["src"] if hero_entry else "",
            "heroAlt": hero_entry["title"] if hero_entry else category.get("title", "Social Media Design"),
            "heroCaption": hero_entry["subtitle"] if hero_entry else "",
            "heroWidth": hero_entry["width"] if hero_entry else 2048,
            "heroHeight": hero_entry["height"] if hero_entry else 1152,
        },
        "filters": metadata.get("filters", []),
        "artworks": artworks,
    }
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    if shared_manifest_path.exists():
        shared = json.loads(shared_manifest_path.read_text(encoding="utf-8"))
        shared["03"] = [
            {
                "type": "image",
                "src": f"./{art['src']}",
                "label": art["title"],
            }
            for art in artworks
        ]
        shared_manifest_path.write_text(json.dumps(shared, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(f"Generated {manifest_path.relative_to(repo_root)} with {len(artworks)} artworks; hero={manifest['category']['heroSrc']}")


if __name__ == "__main__":
    main()
