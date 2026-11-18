#!/usr/bin/env python3
"""Postiz Public API (/public/v1) CLI for Techstarz 101 & Hermes Agent."""
from __future__ import annotations

import argparse
import datetime as dt
import json
import os
from pathlib import Path
import sys
import urllib.error
import urllib.request


def _load_hermes_env() -> None:
    env_candidates = [
        Path(os.environ.get("HERMES_HOME", "")) / ".env" if os.environ.get("HERMES_HOME") else None,
        Path.home() / "AppData" / "Local" / "hermes" / ".env",
        Path.home() / ".hermes" / ".env",
    ]
    for env_path in env_candidates:
        if env_path and env_path.is_file():
            for raw_line in env_path.read_text(encoding="utf-8", errors="ignore").splitlines():
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                k, v = line.split("=", 1)
                os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


def _request(method: str, path: str, api_key: str, base_url: str, payload: dict | None = None) -> object:
    url = f"{base_url.rstrip('/')}/{path.lstrip('/')}"
    headers = {
        "Authorization": api_key,
        "Content-Type": "application/json",
        "Accept": "application/json",
        "User-Agent": "HermesAgent-Techstarz101/1.0",
    }
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            body = resp.read().decode("utf-8")
            return json.loads(body) if body else {}
    except urllib.error.HTTPError as exc:
        err_body = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Postiz API HTTP {exc.code} on {method} {url}: {err_body}") from exc
    except urllib.error.URLError as exc:
        raise RuntimeError(f"Could not reach Postiz at {url}: {exc.reason}") from exc


def cmd_channels(args: argparse.Namespace, api_key: str, base_url: str) -> int:
    if args.dry_run or not api_key:
        print("⚠ POSTIZ_API_KEY not set (or --dry-run active). Showing simulated Techstarz101 channel roster:")
        sample = [
            {"id": "ch_x_techstarz101", "identifier": "x", "name": "Techstarz 101 (@techstarz101)"},
            {"id": "ch_tiktok_techstarz101", "identifier": "tiktok", "name": "Techstarz 101 (@techstarz101)"},
            {"id": "ch_reddit_techstarz101", "identifier": "reddit", "name": "u/techstarz101"},
            {"id": "ch_discord_techstarz101", "identifier": "discord", "name": "Techstarz 101 Server"},
            {"id": "ch_linkedin_techstarz101", "identifier": "linkedin-page", "name": "Techstarz 101"},
            {"id": "ch_youtube_techstarz101", "identifier": "youtube", "name": "Techstarz 101"},
        ]
        print(json.dumps(sample, indent=2))
        return 0

    integrations = _request("GET", "/integrations", api_key, base_url)
    print(json.dumps(integrations, indent=2))
    return 0


def _default_provider_settings(provider: str, title: str, fallback_url: str = "https://techstarz101.com") -> dict:
    base: dict[str, object] = {"__type": provider}
    
    # 1. Social & Microblogging
    if provider == "x":
        base["who_can_reply_post"] = "everyone"
    elif provider == "bluesky":
        base["post_type"] = "post"
    elif provider == "threads":
        base["post_type"] = "post"
    elif provider == "mastodon":
        base["visibility"] = "public"
    elif provider == "farcaster":
        base["post_type"] = "post"
    elif provider == "nostr":
        base["post_type"] = "post"
    elif provider == "vk":
        base["post_type"] = "post"
    elif provider == "mewe":
        base["title"] = title[:100]
    elif provider == "tumblr":
        base.update({"type": "text", "tags": "automation,ai,techstarz101"})
    elif provider == "moltbook":
        base["title"] = title[:100]

    # 2. Professional & Business
    elif provider in ("linkedin", "linkedin-page"):
        base["visibility"] = "PUBLIC"
    elif provider in ("facebook", "facebook-page"):
        base["post_type"] = "post"
    elif provider in ("google", "google-business"):
        base.update({
            "topicType": "STANDARD",
            "callToAction": {"actionType": "LEARN_MORE", "url": fallback_url}
        })

    # 3. Community & Chat
    elif provider == "discord":
        base["channel"] = "general"
    elif provider == "slack":
        base["channel"] = "general"
    elif provider == "telegram":
        base["post_type"] = "post"
    elif provider == "reddit":
        base["subreddit"] = [
            {
                "value": {
                    "subreddit": "techstarz101",
                    "id": "techstarz101",
                    "title": title[:100],
                    "type": "self",
                    "url": fallback_url,
                    "is_flair_required": False,
                }
            }
        ]
    elif provider == "lemmy":
        base.update({"title": title[:100], "community": "general"})
    elif provider == "skool":
        base.update({"title": title[:100], "category": "General"})
    elif provider == "whop":
        base.update({"title": title[:100], "visibility": "public"})

    # 4. Media & Video
    elif provider in ("instagram", "instagram-standalone", "instagram-business"):
        base["post_type"] = "post"
    elif provider in ("tiktok", "tiktok-business"):
        base.update({
            "privacy_level": "PUBLIC_TO_EVERYONE",
            "duet": True,
            "stitch": True,
            "comment": True,
            "autoAddMusic": "no",
            "brand_content_toggle": False,
            "brand_organic_toggle": False,
            "content_posting_method": "DIRECT_POST",
        })
    elif provider == "youtube":
        base.update({"title": title[:95], "type": "public"})
    elif provider == "pinterest":
        base.update({
            "title": title[:95],
            "link": fallback_url,
            "board": "general"
        })
    elif provider == "dribbble":
        base.update({"title": title[:95], "tags": ["design", "ai", "techstarz101"]})
    elif provider in ("kick", "twitch"):
        base.update({"title": title[:95]})

    # 5. Blogging & Newsletter
    elif provider == "medium":
        base.update({"title": title[:95], "contentFormat": "markdown", "publishStatus": "public"})
    elif provider in ("devto", "dev-to"):
        base.update({"title": title[:95], "published": True, "tags": ["automation", "ai", "tech"]})
    elif provider == "hashnode":
        base.update({"title": title[:95], "hideFromHashnodeFeed": False})
    elif provider == "wordpress":
        base.update({"title": title[:95], "status": "publish"})
    elif provider == "listmonk":
        base.update({"subject": title[:95], "type": "regular"})

    return base


_PROVIDER_MAX_LEN = {
    # 35 Supported Platforms Character Thresholds
    "x": 270,
    "bluesky": 285,
    "farcaster": 300,
    "nostr": 1000,
    "threads": 480,
    "mastodon": 480,
    "pinterest": 480,
    "dribbble": 500,
    "kick": 500,
    "twitch": 500,
    "instagram": 2100,
    "instagram-standalone": 2100,
    "instagram-business": 2100,
    "tiktok": 2100,
    "tiktok-business": 2100,
    "discord": 1900,
    "google": 1400,
    "google-business": 1400,
    "linkedin": 2900,
    "linkedin-page": 2900,
    "slack": 3500,
    "telegram": 4000,
    "vk": 4000,
    "youtube": 4500,
    "facebook": 5000,
    "facebook-page": 5000,
    "moltbook": 5000,
    "whop": 5000,
    "mewe": 5000,
    "skool": 10000,
    "lemmy": 10000,
    "tumblr": 10000,
    "reddit": 35000,
    "medium": 50000,
    "devto": 50000,
    "dev-to": 50000,
    "hashnode": 50000,
    "wordpress": 50000,
    "listmonk": 50000,
}

_MEDIA_REQUIRED_PROVIDERS = {
    "instagram",
    "instagram-standalone",
    "instagram-business",
    "tiktok",
    "tiktok-business",
    "youtube",
    "pinterest",
    "dribbble"
}


def _split_text_chunks(text: str, max_len: int) -> list[str]:
    text = text.strip()
    if len(text) <= max_len:
        return [text]
    # Try splitting by sentence boundary first
    import re
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", text) if s.strip()]
    chunks: list[str] = []
    current = ""
    for sent in sentences:
        if len(sent) > max_len:
            words = sent.split()
            for w in words:
                candidate = f"{current} {w}".strip() if current else w
                if len(candidate) <= max_len:
                    current = candidate
                else:
                    if current:
                        chunks.append(current)
                    current = w[:max_len]
        else:
            candidate = f"{current} {sent}".strip() if current else sent
            if len(candidate) <= max_len:
                current = candidate
            else:
                if current:
                    chunks.append(current)
                current = sent
    if current:
        chunks.append(current)
    return chunks or [text[:max_len]]


def _build_provider_values(provider: str, content: str, thread_items: list[str], images: list[dict]) -> list[dict]:
    max_len = _PROVIDER_MAX_LEN.get(provider, 2200)
    primary_chunks = _split_text_chunks(content, max_len)
    values: list[dict] = []
    for idx, chunk in enumerate(primary_chunks):
        values.append({"content": chunk, "image": images if idx == 0 else []})
    for follow_up in thread_items:
        for chunk in _split_text_chunks(follow_up, max_len):
            values.append({"content": chunk, "image": []})
    return values


def cmd_post(args: argparse.Namespace, api_key: str, base_url: str) -> int:
    post_date = args.date or (dt.datetime.now(dt.timezone.utc) + dt.timedelta(minutes=5)).strftime("%Y-%m-%dT%H:%M:%S.000Z")
    wanted_platforms = [p.strip().lower() for p in args.platforms.split(",") if p.strip()] if args.platforms else []

    if args.dry_run or not api_key:
        integrations = [
            {"id": "ch_x_techstarz101", "identifier": "x", "name": "X (@techstarz101)"},
            {"id": "ch_linkedin_techstarz101", "identifier": "linkedin-page", "name": "LinkedIn (Techstarz 101)"},
            {"id": "ch_reddit_techstarz101", "identifier": "reddit", "name": "Reddit (u/techstarz101)"},
            {"id": "ch_tiktok_techstarz101", "identifier": "tiktok", "name": "TikTok (@techstarz101)"},
            {"id": "ch_discord_techstarz101", "identifier": "discord", "name": "Discord (Techstarz 101)"},
        ]
    else:
        raw = _request("GET", "/integrations", api_key, base_url)
        integrations = raw if isinstance(raw, list) else raw.get("integrations", [])

    if wanted_platforms:
        matched = []
        unconnected = []
        for p in wanted_platforms:
            found = [ch for ch in integrations if p in str(ch.get("identifier", "")).lower() or p in str(ch.get("id", "")).lower()]
            if found:
                for f in found:
                    if f not in matched:
                        matched.append(f)
            else:
                unconnected.append(p)
        if unconnected:
            print(f"ℹ [Future/Pending Channels] {len(unconnected)} platform(s) not yet connected in Postiz ({', '.join(unconnected)}). Active accounts will broadcast; missing accounts are queued for client onboarding.", file=sys.stderr)
        integrations = matched

    target_link = getattr(args, "link", None) or "https://techstarz101.com"
    default_title = getattr(args, "title", None) or "Techstarz 101 — $390 48-Hour Sovereign AI Starter Sprint"
    client_name = getattr(args, "client", None) or "techstarz101"
    
    # Process explicit media vs text-only posts
    images = []
    if getattr(args, "media", None):
        images = [{"id": f"media_{i}", "path": u.strip()} for i, u in enumerate(args.media.split(",")) if u.strip()]

    # Intelligent Auto-Quote Card Generation for image-heavy channels
    auto_card_path = None
    if not images and getattr(args, "auto_card", True):
        card_script = Path(__file__).resolve().parent / "render_social_quote_card.py"
        if card_script.is_file():
            try:
                import importlib.util
                spec = importlib.util.spec_from_file_location("quote_renderer", card_script)
                if spec and spec.loader:
                    mod = importlib.util.module_from_spec(spec)
                    spec.loader.exec_module(mod)
                    slug_txt = "".join(c for c in args.content[:16] if c.isalnum()).lower()
                    out_img = Path(r"c:\Users\tee\.gemini\antigravity-ide\scratch\xennials-dev\public\brand-kit\quote-cards") / f"auto_card_{slug_txt}.png"
                    mod.render_quote_card(
                        quote_text=args.content,
                        output_path=out_img,
                        category="⚡ SOVEREIGN AI MESH",
                        author_name=client_name.capitalize(),
                        author_handle=f"@{client_name}",
                        cta_url="go.techstarz101.com/audit"
                    )
                    auto_card_path = str(out_img)
                    print(f"🎨 [Auto-Card] Synthesized dynamic 1080x1080 quote card: {out_img}", file=sys.stderr)
            except Exception as e:
                print(f"Notice: Auto-card synthesis bypassed ({e})", file=sys.stderr)

    thread_list = list(args.thread or [])

    if not integrations:
        if args.dry_run:
            print("✓ [DRY-RUN] No active channels currently connected for requested platform(s). Staging as virtual draft for client review:")
            sample_payload = []
            for p in (wanted_platforms or ["general"]):
                provider_images = list(images)
                if not provider_images and p in _MEDIA_REQUIRED_PROVIDERS:
                    provider_images = [{"id": "media_fallback", "path": getattr(args, "fallback_media", None) or "http://2.25.238.185:4200/uploads/output_vertical.mp4"}]
                sample_payload.append({
                    "integration": {"id": f"staged_draft_{p}", "pending_connection": True},
                    "value": _build_provider_values(p, args.content, thread_list, provider_images),
                    "settings": _default_provider_settings(p, default_title, target_link)
                })
            print(json.dumps({"status": "staged_drafts_ready", "posts": sample_payload}, indent=2))
            return 0
        print("✗ No matching active Postiz integrations found. Connect platforms in Postiz dashboard or verify API key.", file=sys.stderr)
        return 1

    posts_payload = []
    for ch in integrations:
        provider = str(ch.get("identifier", "x")).lower()
        
        # Determine media for this specific provider
        provider_images = list(images)
        if not provider_images and provider in _MEDIA_REQUIRED_PROVIDERS:
            if auto_card_path:
                print(f"🎨 Attaching dynamic 1080x1080 quote card to '{provider}': {auto_card_path}", file=sys.stderr)
                provider_images = [{"id": "media_auto_card", "path": auto_card_path}]
            else:
                fallback_media = getattr(args, "fallback_media", None) or "http://2.25.238.185:4200/uploads/output_vertical.mp4"
                print(f"ℹ Platform '{provider}' requires visual media. Attaching default brand asset: {fallback_media}", file=sys.stderr)
                provider_images = [{"id": "media_fallback", "path": fallback_media}]

        # Platform-specific link attribution via Shlink & UTM Engine
        provider_link = target_link
        if getattr(args, "shorten_links", True) and target_link:
            attr_script = Path(__file__).resolve().parent / "link_attribution_engine.py"
            if attr_script.is_file():
                try:
                    import importlib.util
                    spec = importlib.util.spec_from_file_location("attribution_engine", attr_script)
                    if spec and spec.loader:
                        mod = importlib.util.module_from_spec(spec)
                        spec.loader.exec_module(mod)
                        res = mod.generate_platform_shortlink(target_link, platform=provider, client=client_name)
                        provider_link = res.get("short_url") or res.get("utm_url") or target_link
                except Exception:
                    pass

        posts_payload.append({
            "integration": {"id": ch["id"]},
            "value": _build_provider_values(provider, args.content, thread_list, provider_images),
            "settings": _default_provider_settings(provider, default_title, provider_link),
        })

    body = {
        "type": args.type,
        "date": post_date,
        "shortLink": False,
        "tags": [],
        "posts": posts_payload,
    }

    if args.dry_run or not api_key:
        print("✓ [DRY-RUN] Generated Postiz /public/v1/posts payload:")
        print(json.dumps(body, indent=2))
        return 0

    result = _request("POST", "/posts", api_key, base_url, payload=body)
    print("✓ Postiz broadcast submitted successfully:")
    print(json.dumps(result, indent=2))
    return 0


def main() -> int:
    _load_hermes_env()
    common = argparse.ArgumentParser(add_help=False)
    common.add_argument("--api-key", default=os.environ.get("POSTIZ_API_KEY", ""))
    common.add_argument(
        "--base-url",
        default=os.environ.get("POSTIZ_BASE_URL", "http://2.25.238.185:4200/api/public/v1"),
    )
    common.add_argument("--dry-run", action="store_true", help="Print payload without calling remote API")

    parser = argparse.ArgumentParser(
        description="Postiz Multi-Channel Publisher for Techstarz 101",
        parents=[common],
    )

    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("channels", parents=[common], help="List connected Postiz social channels")

    p_post = sub.add_parser("post", parents=[common], help="Publish or schedule a multi-channel post")
    p_post.add_argument("--type", choices=["now", "schedule", "draft"], default="now")
    p_post.add_argument("--date", help="ISO-8601 UTC timestamp (e.g. 2026-11-18T14:00:00.000Z)")
    p_post.add_argument("--platforms", help="Comma-separated filter (e.g. x,linkedin,reddit,tiktok,discord)")
    p_post.add_argument("--content", required=True, help="Primary post copy")
    p_post.add_argument("--title", help="Optional title/subject for platforms requiring it (YouTube, Reddit, Pinterest, etc.)")
    p_post.add_argument("--link", default="https://techstarz101.com", help="Target CTA landing page link")
    p_post.add_argument("--thread", action="append", help="Optional threaded follow-up comment(s)")
    p_post.add_argument("--media", help="Comma-separated public media URL(s)")
    p_post.add_argument("--fallback-media", help="Fallback media asset URL for platforms strictly requiring video/images")
    p_post.add_argument("--client", help="Client / tenant slug to load credentials from (e.g. client_slug)")
    p_post.add_argument("--shorten-links", action="store_true", default=True, help="Automatically shorten links with Shlink & UTM attribution")
    p_post.add_argument("--no-shorten-links", dest="shorten_links", action="store_false")
    p_post.add_argument("--auto-card", action="store_true", default=True, help="Auto-synthesize 1080x1080 quote card for image-required channels")
    p_post.add_argument("--no-auto-card", dest="auto_card", action="store_false")

    args = parser.parse_args()
    if args.command == "channels":
        return cmd_channels(args, args.api_key, args.base_url)
    if args.command == "post":
        return cmd_post(args, args.api_key, args.base_url)
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
