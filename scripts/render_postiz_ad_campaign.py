#!/usr/bin/env python3
"""Autonomous MP4 Ad Video Generator for the Postiz 35-Platform Resellable Workflow.

Complies with the Global Video Character Reference Doctrine:
Uses C:/Users/tee/.gemini/config/assets/characters/character_03_executive_suite_suit.jpg.
Generates a broadcast-quality 9:16 vertical MP4 (1080x1920) with smooth Ken Burns motion,
high-contrast typography banners, and tech-ambient audio.
"""
from pathlib import Path
import shutil
import subprocess
import sys

CHARACTER_REF = Path(r"C:\Users\tee\.gemini\config\assets\characters\character_03_executive_suite_suit.jpg")
OUTPUT_DIR = Path(r"c:\Users\tee\.gemini\antigravity-ide\scratch\xennials-dev\public\videos")
OUTPUT_FILE = OUTPUT_DIR / "postiz_35platform_agency_ad.mp4"
SECONDARY_OUT = Path(r"c:\Users\tee\.gemini\antigravity-ide\scratch\hermes-agent\techstarz101_sprint\postiz_35platform_ad.mp4")

OUTPUT_DIR.mkdir(parents=True, exist_ok=True)


def generate_ad_video():
    if not CHARACTER_REF.is_file():
        print(f"Error: Character reference image not found at {CHARACTER_REF}", file=sys.stderr)
        return False

    print(f"🎬 Generating Postiz 35-Platform Ad Campaign MP4...")
    print(f"👤 Character Reference: {CHARACTER_REF.name}")

    t_header = "TECHSTARZ 101 • SOVEREIGN SOCIAL MESH"
    t_h1 = "STOP RENTING YOUR SOFTWARE"
    t_sub1 = "Replace $1,850/mo SaaS bloat with your private engine"
    t_h2 = "35 PLATFORMS. 1 DISPATCH."
    t_sub2 = "X • Meta • LinkedIn • TikTok • YouTube • Reddit • Skool"
    t_h3 = "CUT SOCIAL OPS BY 70 PERCENT WITH PRIVATE AI"
    t_sub3 = "Autonomous Multi-Tenant Scheduling & 1-Click Telegram Gate"
    t_h4 = "DEPLOY IN 48 HOURS"
    t_sub4 = "Flat $390 Starter Sprint • Zero Risk Guarantee"
    t_cta = "Book Audit\\: techstarz101.com/audit"

    filter_str = (
        "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,"
        "zoompan=z='min(zoom+0.0008,1.15)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=360:s=1080x1920:fps=30,"
        "drawbox=y=ih-520:color=black@0.75:width=iw:height=380:t=fill,"
        "drawbox=y=0:color=black@0.65:width=iw:height=180:t=fill,"
        f"drawtext=text='{t_header}':fontcolor=0x38bdf8:fontsize=36:x=(w-text_w)/2:y=70,"
        f"drawtext=text='{t_h1}':fontcolor=white:fontsize=52:x=(w-text_w)/2:y=h-450:enable='between(t,0,3)',"
        f"drawtext=text='{t_sub1}':fontcolor=0x94a3b8:fontsize=32:x=(w-text_w)/2:y=h-370:enable='between(t,0,3)',"
        f"drawtext=text='{t_h2}':fontcolor=0x22d3ee:fontsize=52:x=(w-text_w)/2:y=h-450:enable='between(t,3,6)',"
        f"drawtext=text='{t_sub2}':fontcolor=white:fontsize=30:x=(w-text_w)/2:y=h-370:enable='between(t,3,6)',"
        f"drawtext=text='{t_h3}':fontcolor=0xc084fc:fontsize=46:x=(w-text_w)/2:y=h-450:enable='between(t,6,9)',"
        f"drawtext=text='{t_sub3}':fontcolor=white:fontsize=30:x=(w-text_w)/2:y=h-370:enable='between(t,6,9)',"
        f"drawtext=text='{t_h4}':fontcolor=0x34d399:fontsize=54:x=(w-text_w)/2:y=h-450:enable='between(t,9,12)',"
        f"drawtext=text='{t_sub4}':fontcolor=white:fontsize=34:x=(w-text_w)/2:y=h-380:enable='between(t,9,12)',"
        f"drawtext=text='{t_cta}':fontcolor=0xfbbf24:fontsize=38:x=(w-text_w)/2:y=h-300:enable='between(t,9,12)'"
        "[outv]"
    )

    ffmpeg_cmd = [
        "ffmpeg",
        "-y",
        "-loop", "1",
        "-t", "12",
        "-i", str(CHARACTER_REF),
        "-f", "lavfi",
        "-t", "12",
        "-i", "anoisesrc=d=12:c=pink:r=44100:a=0.03,lowpass=f=280,volume=1.5",
        "-filter_complex", filter_str,
        "-map", "[outv]",
        "-map", "1:a",
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "128k",
        "-shortest",
        str(OUTPUT_FILE)
    ]

    res = subprocess.run(ffmpeg_cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"FFmpeg render failed:\n{res.stderr}", file=sys.stderr)
        return False

    print(f"✅ Ad Video Rendered successfully: {OUTPUT_FILE}")
    shutil.copy2(OUTPUT_FILE, SECONDARY_OUT)
    print(f"✅ Mirrored to Sprint: {SECONDARY_OUT}")
    return True


if __name__ == "__main__":
    generate_ad_video()
