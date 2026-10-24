#!/usr/bin/env python3
"""
render_sow.py — Render SOW documents (HTML, Markdown, PDF) from quote JSON, client record, and branding.
"""

from __future__ import annotations

import argparse
import base64
import json
import sys
from datetime import date, datetime, timedelta
from pathlib import Path

import yaml
from jinja2 import Environment, FileSystemLoader, StrictUndefined

def load_yaml(path: Path) -> dict:
    with path.open(encoding="utf-8") as f:
        return yaml.safe_load(f)

def load_json(path: Path) -> dict:
    with path.open(encoding="utf-8") as f:
        return json.load(f)

def embed_logo(branding: dict, repo_root: Path) -> dict:
    logo = branding.get("branding", {}).get("logo_path")
    if not logo:
        return branding
    logo_path = repo_root / logo
    if not logo_path.exists():
        return branding
    data = base64.b64encode(logo_path.read_bytes()).decode()
    ext = logo_path.suffix.lstrip(".")
    mime = {"png": "image/png", "jpg": "image/jpeg", "jpeg": "image/jpeg", "svg": "image/svg+xml"}.get(ext, "image/png")
    branding["branding"]["logo_data_uri"] = f"data:{mime};base64,{data}"
    return branding

def build_sow_number(service_id: str) -> str:
    return f"{service_id}-{date.today().strftime('%Y%m%d')}-001"

def compute_deposit(total: float, pct: float) -> float:
    return round(total * pct / 100.0, 2)

def build_context(quote: dict, client: dict, branding: dict, content: dict, args: argparse.Namespace) -> dict:
    service_id = quote["service_id"]
    if service_id not in content["services"]:
        sys.exit(f"Service {service_id} not in sow_content.yaml")

    service_content = content["services"][service_id]

    template_vars = {
        "quote": quote,
        "client": client,
        "branding": branding["provider"],
        "branding_full": branding,
        "sow_number": build_sow_number(service_id),
        "effective_date": date.today().isoformat(),
        "deposit_pct": branding["stripe"]["deposit_pct"],
        "deposit_amount": compute_deposit(quote["total"], branding["stripe"]["deposit_pct"]),
        "retest_days": quote.get("retest_days", 0),
        "window_start": getattr(args, "window_start", None) or (date.today() + timedelta(days=14)).isoformat(),
        "window_end": getattr(args, "window_end", None) or (date.today() + timedelta(days=28)).isoformat(),
        "delivery_date": getattr(args, "delivery_date", None) or (date.today() + timedelta(days=35)).isoformat(),
        "draft_date": getattr(args, "draft_date", None) or (date.today() + timedelta(days=30)).isoformat(),
    }

    # Flatten scope arguments and client defaults
    for k, v in client.get("scope_defaults", {}).items():
        template_vars.setdefault(k, v)

    # Flatten quote lines/arguments if available
    for line in quote.get("lines", []):
        if "label" in line:
            template_vars.setdefault(line.get("item", ""), line.get("amount"))

    # Interpolate nested Jinja templates inside service_content
    jinja_sub_env = Environment(autoescape=False)
    def interpolate_content(val):
        if isinstance(val, str) and "{{" in val:
            try:
                return jinja_sub_env.from_string(val).render(**template_vars)
            except Exception:
                return val
        elif isinstance(val, list):
            return [interpolate_content(x) for x in val]
        elif isinstance(val, dict):
            return {k: interpolate_content(v) for k, v in val.items()}
        return val

    template_vars["content"] = interpolate_content(service_content)
    template_vars["assets_allowed"] = content.get("assets_allowed", {})

    return template_vars

def render_html(context: dict, template_dir: Path) -> str:
    env = Environment(
        loader=FileSystemLoader(str(template_dir)),
        undefined=StrictUndefined,
        autoescape=True,
        trim_blocks=True,
        lstrip_blocks=True,
    )
    template = env.get_template("sow.html.j2")
    return template.render(**context)

def render_markdown(context: dict, template_dir: Path) -> str:
    env = Environment(
        loader=FileSystemLoader(str(template_dir)),
        undefined=StrictUndefined,
        autoescape=False,
        trim_blocks=True,
        lstrip_blocks=True,
    )
    template = env.get_template("sow.md.j2")
    return template.render(**context)

def render_pdf(html: str, out_path: Path) -> bool:
    try:
        from weasyprint import HTML  # type: ignore
        HTML(string=html).write_pdf(str(out_path))
        return True
    except Exception as e:
        print(f"⚠ WeasyPrint PDF conversion unavailable ({e}). Generated audit-grade HTML & Markdown instead.", file=sys.stderr)
        return False

def main(argv: list[str] | None = None) -> None:
    p = argparse.ArgumentParser(description="Render a SOW from quote JSON.")
    p.add_argument("--quote", required=True, type=Path)
    p.add_argument("--client", required=True, type=Path)
    p.add_argument("--service", required=True)
    p.add_argument("--branding", type=Path, default=Path("config/sow_branding.yaml"))
    p.add_argument("--content",  type=Path, default=Path("config/sow_content.yaml"))
    p.add_argument("--template-dir", type=Path, default=Path("templates"))
    p.add_argument("--out", required=True, type=Path, help="Output path (.pdf, .html, or .md)")
    p.add_argument("--window-start", help="YYYY-MM-DD")
    p.add_argument("--window-end",   help="YYYY-MM-DD")
    p.add_argument("--delivery-date",help="YYYY-MM-DD")
    p.add_argument("--draft-date",   help="YYYY-MM-DD")
    p.add_argument("--md", action="store_true", help="Also render Markdown version")

    args = p.parse_args(argv or sys.argv[1:])

    quote    = load_json(args.quote)
    client   = load_json(args.client)
    branding = load_yaml(args.branding)
    content  = load_yaml(args.content)

    repo_root = Path.cwd()
    branding = embed_logo(branding, repo_root)

    if quote.get("service_id") != args.service:
        sys.exit(f"Service mismatch: quote has {quote.get('service_id')}, --service says {args.service}")

    context = build_context(quote, client, branding, content, args)

    args.out.parent.mkdir(parents=True, exist_ok=True)
    suffix = args.out.suffix.lower()

    if suffix == ".pdf":
        html = render_html(context, args.template_dir)
        html_out = args.out.with_suffix(".html")
        html_out.write_text(html, encoding="utf-8")
        print(f"✅ HTML: {html_out}")
        pdf_ok = render_pdf(html, args.out)
        if pdf_ok:
            print(f"✅ PDF:  {args.out}")
        md_companion = args.out.with_suffix(".md")
        md_companion.write_text(render_markdown(context, args.template_dir), encoding="utf-8")
        print(f"✅ MD:   {md_companion}")
    elif suffix == ".html":
        html = render_html(context, args.template_dir)
        args.out.write_text(html, encoding="utf-8")
        print(f"✅ HTML: {args.out}")
    elif suffix == ".md":
        md = render_markdown(context, args.template_dir)
        args.out.write_text(md, encoding="utf-8")
        print(f"✅ MD:   {args.out}")
    else:
        sys.exit(f"Unsupported output extension: {suffix}. Use .pdf, .html, or .md")

    if args.md and suffix != ".md":
        md_out = args.out.with_suffix(".md")
        md_out.write_text(render_markdown(context, args.template_dir), encoding="utf-8")
        print(f"✅ MD:   {md_out}")

if __name__ == "__main__":
    main()
