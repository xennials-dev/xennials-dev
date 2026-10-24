#!/usr/bin/env python3
"""
stripe_link.py — Create a Stripe Checkout session (or Payment Link) for the SOW deposit.
Supports live Stripe API or offline manual billing mode.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from datetime import datetime, timezone
from pathlib import Path

import yaml

def load_yaml(path: Path) -> dict:
    with path.open(encoding="utf-8") as f:
        return yaml.safe_load(f)

def load_json(path: Path) -> dict:
    with path.open(encoding="utf-8") as f:
        return json.load(f)

def deposit_amount(total: float, pct: float) -> float:
    return round(total * pct / 100.0, 2)

def to_cents(amount: float) -> int:
    return int(round(amount * 100))

def create_checkout_session(
    *,
    quote: dict,
    client: dict,
    branding: dict,
    sow_number: str,
    deposit_pct: float,
    deposit_amt: float,
) -> dict:
    try:
        import stripe
    except ImportError:
        sys.exit("stripe library not installed. Run: pip install stripe")

    api_key = os.environ.get("STRIPE_SECRET_KEY")
    if not api_key:
        print("⚠ STRIPE_SECRET_KEY not set. Falling back to offline record.", file=sys.stderr)
        return offline_record(quote=quote, client=client, sow_number=sow_number, deposit_pct=deposit_pct, deposit_amt=deposit_amt)

    stripe.api_key = api_key
    stripe_cfg = branding.get("stripe", {})
    currency = quote.get("currency", "USD").lower()
    total = quote["total"]

    line_items = [{
        "price_data": {
            "currency": currency,
            "product_data": {
                "name": f"{quote['service_id']} Deposit ({deposit_pct:.0f}%)",
                "description": f"{quote['service_name']} — SOW {sow_number} (Total: {quote['currency']} {total:,.2f})",
            },
            "unit_amount": to_cents(deposit_amt),
        },
        "quantity": 1,
    }]

    balance = round(total - deposit_amt, 2)
    if balance > 0:
        line_items.append({
            "price_data": {
                "currency": currency,
                "product_data": {
                    "name": "Balance due on delivery",
                    "description": "Billed separately upon SOW completion",
                },
                "unit_amount": to_cents(balance),
            },
            "quantity": 1,
        })

    metadata = {
        "sow_number": sow_number,
        "service_id": quote["service_id"],
        "service_name": quote["service_name"],
        "client_legal_name": client["legal_name"],
        "client_email": client.get("email", ""),
        "deposit_pct": str(deposit_pct),
        "deposit_amount": str(deposit_amt),
        "total_amount": str(total),
        "currency": quote["currency"],
        "generated_at": datetime.now(timezone.utc).isoformat(),
    }

    session = stripe.checkout.Session.create(
        mode="payment",
        payment_method_types=["card"],
        line_items=line_items,
        customer_email=client.get("email"),
        success_url=stripe_cfg.get("success_url", "https://techstarz101.com/success"),
        cancel_url=stripe_cfg.get("cancel_url", "https://techstarz101.com/cancel"),
        metadata=metadata,
        payment_intent_data={"metadata": metadata},
        allow_promotion_codes=False,
        invoice_creation={
            "enabled": True,
            "invoice_data": {
                "description": f"SOW {sow_number} — {quote['service_name']}",
                "metadata": metadata,
            },
        },
        expires_at=int((datetime.now(timezone.utc).timestamp()) + 86400),
    )

    return {
        "session_id": session.id,
        "checkout_url": session.url,
        "deposit_amount": deposit_amt,
        "balance_amount": balance,
        "total": total,
        "currency": quote["currency"],
        "sow_number": sow_number,
        "service_id": quote["service_id"],
        "client_email": client.get("email"),
        "expires_at": datetime.fromtimestamp(session.expires_at, tz=timezone.utc).isoformat(),
        "mode": "live_checkout_session",
    }

def offline_record(*, quote, client, sow_number, deposit_pct, deposit_amt) -> dict:
    balance = round(quote["total"] - deposit_amt, 2)
    return {
        "session_id": None,
        "checkout_url": None,
        "deposit_amount": deposit_amt,
        "balance_amount": balance,
        "total": quote["total"],
        "currency": quote["currency"],
        "sow_number": sow_number,
        "service_id": quote["service_id"],
        "client_email": client.get("email"),
        "mode": "offline",
        "instructions": (
            f"Collect {quote['currency']} ${deposit_amt:,.2f} deposit "
            f"({deposit_pct:.0f}% of {quote['currency']} ${quote['total']:,.2f}) "
            f"via ACH, wire, or Stripe invoice before kickoff. Balance of "
            f"{quote['currency']} ${balance:,.2f} due on final delivery."
        ),
    }

def main(argv: list[str] | None = None) -> None:
    p = argparse.ArgumentParser(description="Generate a Stripe deposit link.")
    p.add_argument("--quote", required=True, type=Path)
    p.add_argument("--client", required=True, type=Path)
    p.add_argument("--sow-number", required=True)
    p.add_argument("--branding", type=Path, default=Path("config/sow_branding.yaml"))
    p.add_argument("--out", type=Path, default=None, help="Output JSON path")
    p.add_argument("--offline", action="store_true", help="Skip Stripe API; generate offline billing record.")
    p.add_argument("--deposit-pct", type=float, default=None)

    args = p.parse_args(argv or sys.argv[1:])

    quote    = load_json(args.quote)
    client   = load_json(args.client)
    branding = load_yaml(args.branding)

    deposit_pct = (args.deposit_pct if args.deposit_pct is not None
                   else branding["stripe"]["deposit_pct"])
    deposit_amt = deposit_amount(quote["total"], deposit_pct)

    if args.offline or not os.environ.get("STRIPE_SECRET_KEY"):
        record = offline_record(
            quote=quote, client=client, sow_number=args.sow_number,
            deposit_pct=deposit_pct, deposit_amt=deposit_amt)
    else:
        record = create_checkout_session(
            quote=quote, client=client, branding=branding,
            sow_number=args.sow_number,
            deposit_pct=deposit_pct, deposit_amt=deposit_amt)

    out = args.out or Path(f"out/stripe/{args.sow_number}.json")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(record, indent=2), encoding="utf-8")

    print(f"✅ Stripe record: {out}")
    print(f"   Mode:     {record['mode']}")
    print(f"   SOW:      {record['sow_number']}")
    print(f"   Total:    {record['currency']} ${record['total']:,.2f}")
    print(f"   Deposit:  {record['currency']} ${record['deposit_amount']:,.2f} ({deposit_pct:.0f}%)")
    print(f"   Balance:  {record['currency']} ${record['balance_amount']:,.2f}")
    if record.get("checkout_url"):
        print(f"   Link:     {record['checkout_url']}")
        print(f"   Expires:  {record['expires_at']}")
    elif record.get("instructions"):
        print(f"   Note:     {record['instructions']}")

if __name__ == "__main__":
    main()
