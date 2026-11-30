#!/usr/bin/env python3
"""Scan assets/works/08-content/ brands and generate central manifest.json.

Each brand folder (`nguoi-dan-truyen`, `be-nghia-nang-luong`, `xe-dien-xu-dua`)
contains its own `manifest.json` plus optional `videos/`, `thumbnails/`, `artworks/`.
Dropping new MP4/WebM or JPG/PNG/WebP files into any brand subfolder and re-running
this script automatically appends them into the central manifest without editing HTML/JS.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

VIDEO_EXTS = {".mp4", ".webm", ".mov"}
IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp"}
BRAND_ORDER = ["nguoi-dan-truyen", "be-nghia-nang-luong", "xe-dien-xu-dua"]


def humanize(name: str) -> str:
    stem = Path(name).stem
    parts = re.split(r"[-_]+", stem)
    return " ".join(w.upper() if len(w) <= 3 else w.capitalize() for w in parts if w)


def main() -> None:
    repo_root = Path(__file__).resolve().parent.parent
    content_dir = repo_root / "assets" / "works" / "08-content"
    central_manifest_path = content_dir / "manifest.json"

    brands = []
    video_wall = []

    for slug in BRAND_ORDER:
        brand_dir = content_dir / slug
        brand_manifest_path = brand_dir / "manifest.json"
        if not brand_manifest_path.exists():
            continue

        brand = json.loads(brand_manifest_path.read_text(encoding="utf-8"))
        items = list(brand.get("seedItems", []))
        known_srcs = {item.get("src") for item in items if item.get("src")}

        # Auto-discover additional local videos or artworks placed into brand subfolders
        videos_dir = brand_dir / "videos"
        if videos_dir.exists():
            for vf in sorted(videos_dir.iterdir()):
                if vf.is_file() and vf.suffix.lower() in VIDEO_EXTS:
                    rel = f"assets/works/08-content/{slug}/videos/{vf.name}"
                    if rel not in known_srcs:
                        known_srcs.add(rel)
                        items.append(
                            {
                                "id": f"{slug}-{vf.stem}",
                                "mediaType": "video",
                                "aspect": "9:16",
                                "src": rel,
                                "poster": brand.get("cover") or brand.get("logo"),
                                "title": humanize(vf.name),
                                "subtitle": f"Social Video · {brand['name']}",
                                "platform": "Facebook / TikTok",
                                "externalUrl": (brand.get("socialLinks", {}).get("tiktok") or brand.get("socialLinks", {}).get("facebook") or {}).get("url", ""),
                            }
                        )

        artworks_dir = brand_dir / "artworks"
        if artworks_dir.exists():
            for af in sorted(artworks_dir.iterdir()):
                if af.is_file() and af.suffix.lower() in IMAGE_EXTS:
                    rel = f"assets/works/08-content/{slug}/artworks/{af.name}"
                    if rel not in known_srcs:
                        known_srcs.add(rel)
                        items.append(
                            {
                                "id": f"{slug}-{af.stem}",
                                "mediaType": "image",
                                "aspect": "16:9",
                                "src": rel,
                                "title": humanize(af.name),
                                "subtitle": f"Social Visual · {brand['name']}",
                                "platform": "Social Media",
                            }
                        )

        brand_entry = {
            **brand,
            "items": items,
        }
        brands.append(brand_entry)

        for item in items:
            video_wall.append(
                {
                    **item,
                    "brandSlug": slug,
                    "brandName": brand["name"],
                    "brandIndex": brand["index"],
                    "brandLogo": brand["logo"],
                }
            )

    central = {
        "schemaVersion": 1,
        "category": {
            "no": "08",
            "slug": "08-content",
            "title": "CONTENT CREATION & SOCIAL VIDEO PRODUCTION",
            "concept": "FROM IDEAS TO SOCIAL STORIES.",
            "subtitle": "Social Media · Content Strategy · Video Production · Storytelling",
            "field": "Content Creation · Social Media · Multimedia Production",
            "year": "2024 — Present",
            "scope": "Content Planning · Scriptwriting · Filming · Video Editing · Post-production · Social Publishing",
            "platforms": "Facebook · TikTok · Facebook Reels",
        },
        "channelPerformance": {
            "enabled": False,
            "note": "Populate verified aggregate metrics from TikTok Studio / Meta Business Suite to enable this section.",
            "metrics": None,
        },
        "brands": brands,
        "items": video_wall,
    }
    central_manifest_path.write_text(json.dumps(central, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Generated {central_manifest_path.relative_to(repo_root)} with {len(brands)} brands and {len(video_wall)} showcase items.")


if __name__ == "__main__":
    main()
