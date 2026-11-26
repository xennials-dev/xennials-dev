#!/usr/bin/env python3
"""
Sovereign Multi-Model AI Router & Dispatcher (Production Edition)
=============================================================================
Unified routing system orchestrating:
- Option 2: LiteLLM VPS Proxy (redirecting gpt-4.1 to Gemini, local Ollama, LM Studio)
- Option 3: Sovereign CLI / Hermes Workflow (direct local LLM synthesis + direct Postiz REST API)

All 10 connected social media platforms:
  1. X
  2. Instagram (Facebook Business)
  3. Facebook Page
  4. TikTok
  5. TikTok Business
  6. YouTube
  7. Discord
  8. Reddit
  9. Threads
  10. Bluesky
"""

import os
import sys
import json
import argparse
from pathlib import Path
from datetime import datetime, timezone, timedelta
import requests

# Postiz connection
POSTIZ_URL = os.environ.get("POSTIZ_URL", "http://2.25.238.185:4200")
POSTIZ_API_KEY = os.environ.get("POSTIZ_API_KEY", "")

# Load API key from Hermes environment if not set
if not POSTIZ_API_KEY:
    hermes_env_paths = [
        Path.home() / "AppData" / "Local" / "hermes" / ".env",
        Path.home() / ".hermes" / ".env",
        Path(__file__).resolve().parent.parent / ".env"
    ]
    for p in hermes_env_paths:
        if p.is_file():
            for line in p.read_text(encoding="utf-8", errors="ignore").splitlines():
                line = line.strip()
                if line.startswith("POSTIZ_API_KEY="):
                    POSTIZ_API_KEY = line.split("=", 1)[1].strip().strip('"').strip("'")
                    break
        if POSTIZ_API_KEY:
            break

# Default fallback key if still unset
if not POSTIZ_API_KEY:
    POSTIZ_API_KEY = "31c8e755ae84bcb09ff99128332019e43ad659642eb45177e189909ff83af71c"

# LLM Providers
LITELLM_URL = os.environ.get("LITELLM_URL", "http://2.25.238.185:4000/v1")
LITELLM_KEY = os.environ.get("LITELLM_KEY", "sk-techstarz101-litellm-proxy-key")
OLLAMA_URL = os.environ.get("OLLAMA_URL", "http://127.0.0.1:11434")
LM_STUDIO_URL = os.environ.get("LM_STUDIO_URL", "http://127.0.0.1:1234/v1")

PLATFORM_CONSTRAINTS = {
    "x": {"max_len": 280, "style": "punchy, provocative, 1-2 hashtags, clear CTA, threadable"},
    "bluesky": {"max_len": 300, "style": "conversational, authentic, tech-forward, minimal hashtags"},
    "threads": {"max_len": 500, "style": "engaging story hook, conversational paragraph, question to audience"},
    "instagram": {"max_len": 2200, "style": "aesthetic hook, rich spacing, 10-15 targeted hashtags, link-in-bio prompt"},
    "facebook": {"max_len": 5000, "style": "authoritative, storytelling, value-first, direct link embedded"},
    "reddit": {"max_len": 10000, "style": "transparent markdown, community-focused, no self-promotional spam, discussion prompt"},
    "discord": {"max_len": 2000, "style": "rich markdown, emoji bullet points, announcement tone, bold highlights"},
    "tiktok": {"max_len": 2200, "style": "hook in first 3 words, viral cadence, trending hashtags (#tech #ai #automation)"},
    "tiktok-business": {"max_len": 2200, "style": "ROI-focused caption, high intent, product value proposition, targeted tags"},
    "youtube": {"max_len": 5000, "style": "compelling video title + structured description with timestamps, key takeaways, links"}
}

MEDIA_REQUIRED_PLATFORMS = {"instagram", "tiktok", "tiktok-business", "youtube", "pinterest"}

def query_litellm(prompt: str, system_prompt: str = "You are a master social media copywriter.") -> str:
    headers = {
        "Authorization": f"Bearer {LITELLM_KEY}",
        "Content-Type": "application/json"
    }
    payload = {
        "model": "gpt-4.1",
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": prompt}
        ],
        "temperature": 0.7
    }
    resp = requests.post(f"{LITELLM_URL}/chat/completions", headers=headers, json=payload, timeout=15.0)
    resp.raise_for_status()
    return resp.json()["choices"][0]["message"]["content"].strip()

def query_ollama(prompt: str, system_prompt: str = "You are a master social media copywriter.", model: str = "mistral-nemo") -> str:
    payload = {
        "model": model,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": prompt}
        ],
        "stream": False
    }
    resp = requests.post(f"{OLLAMA_URL}/api/chat", json=payload, timeout=2.0)
    resp.raise_for_status()
    return resp.json()["message"]["content"].strip()

def query_lmstudio(prompt: str, system_prompt: str = "You are a master social media copywriter.") -> str:
    headers = {"Content-Type": "application/json"}
    payload = {
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": prompt}
        ],
        "temperature": 0.7
    }
    resp = requests.post(f"{LM_STUDIO_URL}/chat/completions", headers=headers, json=payload, timeout=2.0)
    resp.raise_for_status()
    return resp.json()["choices"][0]["message"]["content"].strip()

def synthesize_with_fallback(prompt: str, system_prompt: str = "") -> tuple[str, str]:
    """Tries LLM providers in priority order and returns (content, provider_name)."""
    # 1. LiteLLM Proxy on VPS (Option 2)
    try:
        content = query_litellm(prompt, system_prompt)
        return content, "Option 2: LiteLLM VPS Proxy"
    except Exception:
        pass

    # 2. Local Ollama (Option 3)
    try:
        content = query_ollama(prompt, system_prompt)
        return content, "Option 3: Local Ollama (mistral-nemo)"
    except Exception:
        pass

    # 3. Local LM Studio (Option 3)
    try:
        content = query_lmstudio(prompt, system_prompt)
        return content, "Option 3: Local LM Studio"
    except Exception:
        pass

    # Fallback template
    fallback = (
        f"{prompt}\n\n"
        "⚡ Automated via Techstarz 101 Sovereign Social Engine.\n"
        "Explore sovereign automation: https://techstarz101.com"
    )
    return fallback, "Option 3: Deterministic Rule Fallback"

def adapt_post_for_platform(base_topic: str, platform: str) -> tuple[str, str]:
    config = PLATFORM_CONSTRAINTS.get(platform, {"max_len": 500, "style": "engaging tech update"})
    sys_prompt = (
        f"You are an elite growth marketer writing for {platform.upper()}.\n"
        f"Format guidelines: {config['style']}.\n"
        f"Max length: {config['max_len']} characters.\n"
        "Return ONLY the finalized ready-to-publish post text. Do not include markdown codeblocks or quotes."
    )
    user_prompt = f"Write a high-converting post about this topic:\n{base_topic}"
    content, provider = synthesize_with_fallback(user_prompt, sys_prompt)
    if len(content) > config["max_len"]:
        content = content[:config["max_len"] - 3] + "..."
    return content, provider

def list_channels():
    headers = {
        "Authorization": POSTIZ_API_KEY,
        "Accept": "application/json"
    }
    r = requests.get(f"{POSTIZ_URL}/api/public/v1/integrations", headers=headers, timeout=10)
    r.raise_for_status()
    return r.json()

def schedule_broadcast(topic: str, channels: list[dict], schedule_iso: str = None, dry_run: bool = False):
    if not schedule_iso:
        target_dt = datetime.now(timezone.utc) + timedelta(hours=1)
        schedule_iso = target_dt.strftime("%Y-%m-%dT%H:%M:%S.000Z")

    posts_payload = []
    print(f"Synthesizing platform-adapted copy across {len(channels)} channel(s)...")

    for ch in channels:
        provider = str(ch.get("identifier", "x")).lower()
        copy, llm_tier = adapt_post_for_platform(topic, provider)
        print(f"  ✓ [{provider.upper()}] via {llm_tier} ({len(copy)} chars)")

        images = []
        if provider in MEDIA_REQUIRED_PLATFORMS:
            images = [{"id": "media_fallback", "path": "http://2.25.238.185:4200/uploads/output_vertical.mp4"}]

        posts_payload.append({
            "integration": {"id": ch["id"]},
            "value": [
                {
                    "content": copy,
                    "image": images
                }
            ],
            "settings": {
                "title": f"Techstarz 101 — {topic[:40]}",
                "link": "https://techstarz101.com"
            }
        })

    body = {
        "type": "schedule",
        "date": schedule_iso,
        "shortLink": False,
        "tags": [],
        "posts": posts_payload
    }

    if dry_run:
        print("\n[DRY RUN] Generated Postiz Broadcast Payload:")
        print(json.dumps(body, indent=2))
        return body

    headers = {
        "Authorization": POSTIZ_API_KEY,
        "Content-Type": "application/json",
        "Accept": "application/json"
    }
    r = requests.post(f"{POSTIZ_URL}/api/public/v1/posts", headers=headers, json=body, timeout=20)
    r.raise_for_status()
    return r.json()

def main():
    parser = argparse.ArgumentParser(description="Sovereign Multi-Model AI Router & Scheduler")
    subparsers = parser.add_subparsers(dest="command")

    # channels
    subparsers.add_parser("channels", help="List all 10 connected channels")

    # synthesize
    syn = subparsers.add_parser("synthesize", help="Synthesize adapted copy across platforms")
    syn.add_argument("--topic", required=True, help="Draft topic or announcement")
    syn.add_argument("--platforms", default="all", help="Comma-separated platforms or 'all'")

    # schedule
    sch = subparsers.add_parser("schedule", help="Synthesize and schedule broadcast to Postiz")
    sch.add_argument("--topic", required=True, help="Topic or announcement draft")
    sch.add_argument("--platforms", default="all", help="Comma-separated platforms or 'all'")
    sch.add_argument("--time", default=None, help="Schedule time in UTC (ISO format, default +1hr)")
    sch.add_argument("--dry-run", action="store_true", help="Simulate payload without creating post")

    args = parser.parse_args()

    if args.command == "channels":
        channels = list_channels()
        active = [c for c in channels if not c.get("disabled")]
        print(f"Connected Channels ({len(active)}):")
        for c in active:
            print(f"  - [{c.get('identifier', 'n/a')}] {c.get('name')} (ID: {c.get('id')})")

    elif args.command == "synthesize":
        platforms = list(PLATFORM_CONSTRAINTS.keys()) if args.platforms == "all" else [p.strip() for p in args.platforms.split(",")]
        results = {}
        for p in platforms:
            copy, provider = adapt_post_for_platform(args.topic, p)
            results[p] = {"copy": copy, "provider": provider}
        print(json.dumps(results, indent=2))

    elif args.command == "schedule":
        all_channels = list_channels()
        active = [c for c in all_channels if not c.get("disabled")]

        if args.platforms != "all":
            wanted = [p.strip().lower() for p in args.platforms.split(",")]
            active = [c for c in active if str(c.get("identifier", "")).lower() in wanted]

        if not active:
            print("No matching active channels found.", file=sys.stderr)
            sys.exit(1)

        print(f"Executing Sovereign Broadcast across {len(active)} channel(s)...")
        res = schedule_broadcast(args.topic, active, schedule_iso=args.time, dry_run=args.dry_run)
        print("\nSuccess! Schedule confirmed:")
        print(json.dumps(res, indent=2))

    else:
        parser.print_help()

if __name__ == "__main__":
    main()
