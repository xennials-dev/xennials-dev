#!/usr/bin/env python3
"""
delivery_portal.py — Generates secure, tokenized client delivery packages and links.
Computes SHA256 cryptographic checksums for all deliverable files.

Usage:
  python scripts/delivery_portal.py --sow 20261024-VA-001-acme-corp
"""

from __future__ import annotations

import argparse
import hashlib
import hmac
import json
import os
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENG_DIR = ROOT / "out" / "engagements"
SERVICE_RUNS_DIR = ROOT / "out" / "service_runs"
DELIVERY_SECRET = os.environ.get("DELIVERY_SECRET_KEY", "techstarz101-secure-delivery-salt-2026")


def generate_token(sow: str) -> str:
    return hmac.new(DELIVERY_SECRET.encode("utf-8"), sow.encode("utf-8"), hashlib.sha256).hexdigest()[:32]


def verify_token(sow: str, token: str) -> bool:
    expected = generate_token(sow)
    return hmac.compare_digest(expected, token)


def hash_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        while chunk := f.read(65536):
            h.update(chunk)
    return h.hexdigest()


def get_delivery_package(sow: str) -> dict:
    eng_dir = ENG_DIR / sow
    status_file = SERVICE_RUNS_DIR / f"{sow}.json"

    status_data = {}
    if status_file.exists():
        try:
            status_data = json.loads(status_file.read_text(encoding="utf-8"))
        except Exception:
            pass

    files = []
    # Search delivered and reports subdirs
    for sub in ("delivered", "reports", ""):
        search_dir = eng_dir / sub
        if not search_dir.exists():
            continue
        for p in search_dir.iterdir():
            if p.is_file() and p.suffix.lower() in (".pdf", ".csv", ".xlsx", ".md", ".html", ".zip", ".json"):
                if not any(f["name"] == p.name for f in files):
                    files.append({
                        "name": p.name,
                        "rel_path": str(p.relative_to(ROOT)),
                        "size_bytes": p.stat().st_size,
                        "sha256": hash_file(p),
                        "modified_at": datetime.fromtimestamp(p.stat().st_mtime, tz=timezone.utc).isoformat()
                    })

    token = generate_token(sow)
    return {
        "sow_number": sow,
        "service_id": status_data.get("service_id", "SECURITY-SERVICE"),
        "status": status_data.get("status", "completed"),
        "finished_at": status_data.get("finished_at", datetime.now(timezone.utc).isoformat()),
        "token": token,
        "delivery_url": f"/deliver?sow={sow}&token={token}",
        "deliverables": files,
        "deliverable_count": len(files)
    }


def main():
    p = argparse.ArgumentParser(description="Generate secure delivery portal package")
    p.add_argument("--sow", required=True, help="SOW Number")
    args = p.parse_args()

    pkg = get_delivery_package(args.sow)
    print(f"\n🔐 Secure Delivery Portal Package for {args.sow}:")
    print(f"🔗 URL: http://127.0.0.1:8080{pkg['delivery_url']}")
    print(f"📦 Files Verified: {pkg['deliverable_count']}")
    for f in pkg["deliverables"]:
        print(f"   • {f['name']:<30} {f['size_bytes']:>8} bytes   SHA256: {f['sha256'][:16]}…")

    manifest = ENG_DIR / args.sow / "delivery_manifest.json"
    manifest.parent.mkdir(parents=True, exist_ok=True)
    manifest.write_text(json.dumps(pkg, indent=2), encoding="utf-8")
    print(f"📄 Manifest saved → {manifest}\n")


if __name__ == "__main__":
    main()
