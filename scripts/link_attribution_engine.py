#!/usr/bin/env python3
"""Sovereign Link Shortener & Attribution Engine (Shlink / UTM Generator).

Connects to the self-hosted Shlink instance on the Techstarz 101 VPS (2.25.238.185:8090 / https://techstarz101.com/go)
to generate branded, trackable short URLs with granular per-platform UTM attribution.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
from urllib.parse import parse_qs, urlencode, urlparse, urlunparse
import urllib.request
import urllib.error

SHLINK_ENDPOINT = os.getenv("SHLINK_ENDPOINT", "http://2.25.238.185:8090/rest/v3/short-urls")
SHLINK_API_KEY = os.getenv("SHLINK_API_KEY", "eb1a3545-2bfc-435c-835e-2123704793da")
DEFAULT_SHORT_DOMAIN = os.getenv("SHLINK_SHORT_DOMAIN", "go.techstarz101.com")


def build_utm_url(
    base_url: str,
    platform: str,
    campaign: str = "sovereign_mesh",
    client: str = "techstarz101",
    medium: str | None = None,
) -> str:
    """Injects UTM parameters into target URL without duplicating existing query keys."""
    parsed = urlparse(base_url)
    qs = parse_qs(parsed.query)

    # Determine medium
    if not medium:
        if platform in ("discord", "slack", "telegram", "reddit", "skool", "whop"):
            medium = "community"
        elif platform in ("medium", "devto", "hashnode", "wordpress", "listmonk"):
            medium = "publishing"
        else:
            medium = "social"

    qs["utm_source"] = [platform]
    qs["utm_medium"] = [medium]
    qs["utm_campaign"] = [campaign]
    qs["utm_content"] = [client]

    new_query = urlencode(qs, doseq=True)
    return urlunparse((
        parsed.scheme or "https",
        parsed.netloc,
        parsed.path,
        parsed.params,
        new_query,
        parsed.fragment,
    ))


def shorten_url(
    long_url: str,
    custom_slug: str | None = None,
    tags: list[str] | None = None,
    api_key: str = SHLINK_API_KEY,
    endpoint: str = SHLINK_ENDPOINT,
) -> dict:
    """Creates a trackable short URL via Shlink REST API.

    Returns dict with 'short_url', 'slug', 'long_url', and 'source'.
    """
    payload: dict = {
        "longUrl": long_url,
        "findIfExists": True,
        "validateUrl": False,
    }
    if custom_slug:
        payload["customSlug"] = custom_slug.strip().lower()
    if tags:
        payload["tags"] = tags

    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        endpoint,
        data=data,
        headers={
            "X-Api-Key": api_key,
            "Content-Type": "application/json",
            "User-Agent": "Techstarz101-AttributionEngine/1.0",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=5) as resp:
            res_data = json.loads(resp.read().decode("utf-8"))
            short_url = res_data.get("shortUrl", "")
            slug = res_data.get("shortCode", "")
            return {
                "success": True,
                "short_url": short_url,
                "slug": slug,
                "long_url": long_url,
                "source": "shlink_api",
            }
    except Exception as exc:
        # Graceful fallback: return UTM tagged long URL so post is never blocked
        fallback_slug = custom_slug or "direct"
        return {
            "success": False,
            "short_url": long_url,
            "slug": fallback_slug,
            "long_url": long_url,
            "source": "utm_fallback",
            "warning": str(exc),
        }


def generate_platform_shortlink(
    target_url: str,
    platform: str,
    client: str = "techstarz101",
    campaign: str = "sovereign_mesh",
    slug_prefix: str | None = None,
) -> dict:
    """High-level generator that combines UTM tagging and Shlink short URL creation."""
    utm_url = build_utm_url(target_url, platform=platform, campaign=campaign, client=client)
    custom_slug = f"{client[:8]}-{platform[:6]}-{slug_prefix}" if slug_prefix else None
    tags = [client, platform, campaign]
    result = shorten_url(utm_url, custom_slug=custom_slug, tags=tags)
    result["platform"] = platform
    result["utm_url"] = utm_url
    return result


def main():
    parser = argparse.ArgumentParser(description="Techstarz 101 Link Shortener & Attribution Engine")
    parser.add_argument("--url", required=True, help="Destination long URL (e.g. https://techstarz101.com/audit)")
    parser.add_argument("--platform", default="x", help="Platform identifier (e.g. x, linkedin, tiktok)")
    parser.add_argument("--client", default="techstarz101", help="Client tenant slug (e.g. techstarz101, precisionhvac)")
    parser.add_argument("--campaign", default="sovereign_mesh", help="Campaign name for UTM tagging")
    parser.add_argument("--slug", default=None, help="Optional custom slug suffix")
    parser.add_argument("--json", action="store_true", help="Output raw JSON")

    args = parser.parse_args()
    res = generate_platform_shortlink(
        target_url=args.url,
        platform=args.platform,
        client=args.client,
        campaign=args.campaign,
        slug_prefix=args.slug,
    )

    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(f"🎯 Destination URL : {res['long_url']}")
        print(f"🏷️  UTM Tagged URL : {res['utm_url']}")
        print(f"🔗 Branded Short   : {res['short_url']}")
        print(f"📦 Source Engine   : {res['source']}")


if __name__ == "__main__":
    main()

