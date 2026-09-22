#!/usr/bin/env python3
"""
Xennials Autonomous Fleet Engine - Master Thumbnail Generator
Generates premium 1280x720 (16:9) dark-mode poster thumbnails for all video assets.
"""

import os
import math
from PIL import Image, ImageDraw, ImageFont

# Define all 10 video assets with their visual design specifications
ASSETS_CONFIG = [
    {
        "id": "01-define",
        "video": "assets/videos/01-define.mp4",
        "badge": "LIFECYCLE STAGE 01",
        "badge_color": (6, 182, 212),       # Cyan
        "title": "01 DEFINE",
        "subtitle": "Natural Language Objective & Guardrail Definition",
        "metrics": "Telemetry: 1.2ms | Egress: Zero | Swarm Ready",
        "accent": (6, 182, 212)
    },
    {
        "id": "image_20260921_211824",
        "alias": "02-compose",
        "video": "assets/videos/image_20260921_211824.mp4",
        "badge": "LIFECYCLE STAGE 02",
        "badge_color": (139, 92, 246),     # Purple
        "title": "02 COMPOSE",
        "subtitle": "Visual Trigger Wiring & Subagent Handoff Orchestration",
        "metrics": "Node: Activepieces | Engine: Hermes Swarm Core",
        "accent": (139, 92, 246)
    },
    {
        "id": "image_20260921_211940",
        "alias": "03-test",
        "video": "assets/videos/image_20260921_211940.mp4",
        "badge": "LIFECYCLE STAGE 03",
        "badge_color": (245, 158, 11),     # Amber
        "title": "03 TEST",
        "subtitle": "Sandboxed Simulation & Real-Time Decision Trace Audit",
        "metrics": "Sandbox: Air-Gapped | Isolation: Container Level",
        "accent": (245, 158, 11)
    },
    {
        "id": "image_20260921_212053",
        "alias": "04-deploy",
        "video": "assets/videos/image_20260921_212053.mp4",
        "badge": "LIFECYCLE STAGE 04",
        "badge_color": (16, 185, 129),     # Emerald
        "title": "04 DEPLOY",
        "subtitle": "1-Click Global Autonomous Fleet Rollout & Health Telemetry",
        "metrics": "SLA: 99.98% Uptime | Latency: <50ms Global",
        "accent": (16, 185, 129)
    },
    {
        "id": "autonomous-fleet-execution-trace",
        "video": "assets/videos/autonomous-fleet-execution-trace.mp4",
        "badge": "LIVE BENCHMARK",
        "badge_color": (16, 185, 129),     # Emerald
        "title": "142 INVOICES IN 42ms",
        "subtitle": "High-Speed VisionOCR Execution Trace & General Ledger Reconciliation",
        "metrics": "Confidence: 99.4% | Model: Qwen 2.5 32B | ERP: Odoo 18",
        "accent": (16, 185, 129)
    },
    {
        "id": "autonomous-fleet-sandbox",
        "video": "assets/videos/autonomous-fleet-sandbox.mp4",
        "badge": "INTERACTIVE LAB",
        "badge_color": (99, 102, 241),     # Indigo
        "title": "AUTONOMOUS FLEET SANDBOX",
        "subtitle": "Multi-Turn Agent Playground & Task Routing Simulator",
        "metrics": "Workers: 8 Swarm Nodes | Zero Cloud Data Leakage",
        "accent": (99, 102, 241)
    },
    {
        "id": "reconcile-invoices",
        "video": "assets/videos/reconcile-invoices.mp4",
        "badge": "ENTERPRISE USE CASE 01",
        "badge_color": (245, 158, 11),     # Amber
        "title": "RECONCILE YESTERDAY'S INVOICES",
        "subtitle": "Autonomous GL Discrepancy Matching & Vendor Bill Posting",
        "metrics": "Status: Auto-Reconciled | Protocol: JSON-RPC | Human Lag: 0",
        "accent": (245, 158, 11)
    },
    {
        "id": "extract-bol-route-freight",
        "video": "assets/videos/extract-bol-route-freight.mp4",
        "badge": "ENTERPRISE USE CASE 02",
        "badge_color": (6, 182, 212),       # Cyan
        "title": "EXTRACT BOL & ROUTE FREIGHT",
        "subtitle": "Bill of Lading Optical Extraction & Predictive Carrier Routing",
        "metrics": "Dim-Weight Calc: Passed | Egress: 0 | Dispatch: Instant",
        "accent": (6, 182, 212)
    },
    {
        "id": "triage-500-tickets",
        "video": "assets/videos/triage-500-tickets.mp4",
        "badge": "ENTERPRISE USE CASE 03",
        "badge_color": (236, 72, 153),     # Pink
        "title": "TRIAGE 500 INBOUND TICKETS",
        "subtitle": "Continuous Stream Sentiment, Priority Scoring & Auto-Assignment",
        "metrics": "Batch: 500 Inbound | SLA: Sub-2min Response | Accuracy: 99.8%",
        "accent": (236, 72, 153)
    },
    {
        "id": "air-gapped-clinical-record",
        "video": "assets/videos/air-gapped-clinical-record.mp4",
        "badge": "HEALTHCARE / HIPAA",
        "badge_color": (16, 185, 129),     # Emerald
        "title": "AIR-GAPPED CLINICAL SUMMARY",
        "subtitle": "On-Premise HIPAA-Compliant Medical EHR Extraction & Synthesis",
        "metrics": "Security: Air-Gapped | Encryption: AES-256 | Daemon: Active",
        "accent": (16, 185, 129)
    }
]

def get_font(size: int, bold: bool = False):
    """Fallback font loader."""
    font_names = ["segoeui.ttf", "arial.ttf", "arialbd.ttf", "tahoma.ttf", "DejaVuSans.ttf"]
    if bold:
        font_names = ["segoeuib.ttf", "arialbd.ttf", "tahomabd.ttf"] + font_names
    for name in font_names:
        try:
            return ImageFont.truetype(name, size)
        except Exception:
            continue
    return ImageFont.load_default()

def draw_rounded_rect(draw, bbox, radius, fill=None, outline=None, width=1):
    x0, y0, x1, y1 = bbox
    draw.rounded_rectangle([x0, y0, x1, y1], radius=radius, fill=fill, outline=outline, width=width)

def generate_thumbnail(config: dict, output_dir: str):
    w, h = 1280, 720
    im = Image.new("RGB", (w, h), color=(11, 15, 25))  # Deep midnight navy (#0b0f19)
    draw = ImageDraw.Draw(im)

    # 1. Background radial / gradient glow
    accent = config["accent"]
    for r in range(400, 0, -20):
        alpha = int(35 * (1 - r / 400))
        glow_col = (
            min(255, 11 + int(accent[0] * (alpha / 255.0))),
            min(255, 15 + int(accent[1] * (alpha / 255.0))),
            min(255, 25 + int(accent[2] * (alpha / 255.0)))
        )
        draw.ellipse([w - 300 - r, 80 - r, w - 300 + r, 80 + r], fill=glow_col)

    # 2. Ambient grid lines
    grid_color = (25, 34, 52)
    for x in range(0, w, 80):
        draw.line([(x, 0), (x, h)], fill=grid_color, width=1)
    for y in range(0, h, 80):
        draw.line([(0, y), (w, y)], fill=grid_color, width=1)

    # 3. Outer border frame with glowing corner brackets
    draw_rounded_rect(draw, [24, 24, w - 24, h - 24], radius=24, outline=(45, 55, 78), width=2)
    draw.line([(24, 80), (24, 24), (80, 24)], fill=accent, width=4)
    draw.line([(w - 80, 24), (w - 24, 24), (w - 24, 80)], fill=accent, width=4)
    draw.line([(24, h - 80), (24, h - 24), (80, h - 24)], fill=accent, width=4)
    draw.line([(w - 80, h - 24), (w - 24, h - 24), (w - 24, h - 80)], fill=accent, width=4)

    # 4. Top Status Header
    f_badge = get_font(18, bold=True)
    f_mono = get_font(16)
    
    # Category / Stage Pill
    badge_text = f"  {config['badge']}  "
    draw_rounded_rect(draw, [60, 60, 320, 96], radius=10, fill=(19, 27, 46), outline=config["badge_color"], width=2)
    # Ping dot
    draw.ellipse([76, 74, 86, 84], fill=config["badge_color"])
    draw.text((96, 68), config["badge"], fill=config["badge_color"], font=f_badge)

    # Top right sovereign badge
    sys_tag = "XENNIALS SOVEREIGN FLEET  |  AIR-GAPPED v3.0"
    draw.text((w - 520, 70), sys_tag, fill=(148, 163, 184), font=f_mono)

    # 5. Play Button Aura and Icon in Center-Right
    cx, cy = w - 320, h // 2 + 10
    pradius = 76
    # Outer pulse ring
    draw.ellipse([cx - pradius - 18, cy - pradius - 18, cx + pradius + 18, cy + pradius + 18], outline=(*accent, 90), width=2)
    draw.ellipse([cx - pradius, cy - pradius, cx + pradius, cy + pradius], fill=(19, 27, 46), outline=accent, width=3)
    # Play triangle
    tri = [
        (cx - 16, cy - 30),
        (cx - 16, cy + 30),
        (cx + 30, cy)
    ]
    draw.polygon(tri, fill=accent)

    # 6. Main Title Typography
    f_title = get_font(46, bold=True)
    f_subtitle = get_font(22)
    f_metrics = get_font(18, bold=True)

    draw.text((60, 230), config["title"], fill=(248, 250, 252), font=f_title)
    draw.text((60, 305), config["subtitle"], fill=(203, 213, 225), font=f_subtitle)

    # 7. Metrics Glass Panel Box
    draw_rounded_rect(draw, [60, 420, w - 460, 520], radius=16, fill=(15, 23, 42), outline=(51, 65, 85), width=2)
    draw.text((85, 442), "LIVE TELEMETRY PARAMETERS", fill=(148, 163, 184), font=get_font(14, bold=True))
    draw.text((85, 472), config["metrics"], fill=accent, font=f_metrics)

    # 8. Bottom Footer Status Bar
    draw.line([(60, h - 85), (w - 60, h - 85)], fill=(30, 41, 59), width=1)
    footer_text = "ENGINE: HERMES 3.0 MULTI-AGENT  •  MODEL: QWEN 2.5 32B  •  EGRESS: 0 BYTES  •  4K ULTRA-HD REMOTION"
    draw.text((60, h - 65), footer_text, fill=(100, 116, 139), font=get_font(14))

    # Save to JPG and PNG
    out_base = os.path.join(output_dir, config["id"])
    im.save(f"{out_base}.jpg", quality=95)
    im.save(f"{out_base}.png")
    print(f"Generated: {out_base}.jpg & .png")

    # If an alias exists (like 02-compose for image_20260921_211824), save under alias as well
    if "alias" in config:
        alias_base = os.path.join(output_dir, config["alias"])
        im.save(f"{alias_base}.jpg", quality=95)
        im.save(f"{alias_base}.png")
        print(f"  + Alias: {alias_base}.jpg & .png")


def main():
    target_dirs = [
        r"C:\Users\tee\.gemini\antigravity-ide\scratch\xennials-dev\assets\thumbnails",
        r"C:\Users\tee\.gemini\antigravity-ide\scratch\xennials\assets\thumbnails",
        r"C:\Users\tee\.gemini\antigravity-ide\scratch\xennials\public\assets\thumbnails"
    ]
    for d in target_dirs:
        os.makedirs(d, exist_ok=True)
        print(f"\n--- Generating 10 Fleet Thumbnails in: {d} ---")
        for asset in ASSETS_CONFIG:
            generate_thumbnail(asset, d)

if __name__ == "__main__":
    main()
