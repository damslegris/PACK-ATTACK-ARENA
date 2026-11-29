#!/usr/bin/env python3
"""Report uncompressed project sizes by category (informational)."""
import json
import os
import sys

EXCLUDED_DIRS = {
    "node_modules", ".git", ".cache", ".arena", ".venv", ".pytest_cache", "__pycache__", "tmp", "delivery", ".npm", ".playwright-cli"
}

CATEGORIES = {
    "Character & Prop 3D Models (assets/models)": lambda rel: rel.startswith("assets/models/"),
    "Textures — Skins, Env, UI (assets/textures)": lambda rel: rel.startswith("assets/textures/"),
    "Art direction & field LODs (assets/art)": lambda rel: rel.startswith("assets/art/"),
    "Production reviews and test evidence": lambda rel: rel.startswith(("verification/", "review/")),
    "Audio & Music (assets/audio)": lambda rel: rel.startswith("assets/audio/"),
    "Typography & Fonts (assets/fonts)": lambda rel: rel.startswith("assets/fonts/"),
    "Compiled Self-Contained Runtime (runtime + styles + index.html)": lambda rel: rel.startswith("runtime/") or rel.startswith("styles/") or rel == "index.html",
    "Source Code & Build Scripts (src + scripts + config)": lambda rel: rel.startswith("src/") or rel.startswith("scripts/") or rel in ("package.json", "package-lock.json", "tsconfig.json", ".gitignore"),
    "Editable 3D/Asset Source Pipeline (blender)": lambda rel: rel.startswith("blender/"),
    "Official References (references)": lambda rel: rel.startswith("references/"),
    "Documentation & Presentation (docs + presentation)": lambda rel: rel.startswith("docs/") or rel.startswith("presentation/"),
}

def audit(root_dir: str):
    cat_bytes = {k: 0 for k in CATEGORIES}
    cat_bytes["Other"] = 0
    file_count = 0
    total_bytes = 0
    largest_files = []

    for dirpath, dirnames, filenames in os.walk(root_dir):
        dirnames[:] = [d for d in dirnames if d not in EXCLUDED_DIRS]
        for fname in filenames:
            fpath = os.path.join(dirpath, fname)
            if os.path.islink(fpath):
                continue
            sz = os.path.getsize(fpath)
            rel = os.path.relpath(fpath, root_dir).replace("\\", "/")
            total_bytes += sz
            file_count += 1
            largest_files.append((sz, rel))
            matched = False
            for cname, pred in CATEGORIES.items():
                if pred(rel):
                    cat_bytes[cname] += sz
                    matched = True
                    break
            if not matched:
                cat_bytes["Other"] += sz

    largest_files.sort(reverse=True)
    report = {
        "root": root_dir,
        "file_count": file_count,
        "total_bytes": total_bytes,
        "total_mb_decimal": round(total_bytes / 1_000_000, 3),
        "categories": {
            k: {"bytes": v, "mb_decimal": round(v / 1_000_000, 3)}
            for k, v in cat_bytes.items() if v > 0
        },
        "top_15_largest_files": [
            {"path": rel, "bytes": sz, "mb_decimal": round(sz / 1_000_000, 3)}
            for sz, rel in largest_files[:15]
        ]
    }
    print(json.dumps(report, indent=2))

if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    audit(target)
