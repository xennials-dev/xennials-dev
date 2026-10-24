#!/usr/bin/env python3
"""
stripe_webhook.py — Receive Stripe events, mark SOW as paid, trigger kickoff.
Run: python scripts/stripe_webhook.py
"""
import json
import os
from datetime import datetime, timezone
from pathlib import Path

def run_app():
    try:
        import stripe
        from flask import Flask, request, abort
    except ImportError:
        print("flask or stripe not installed. Run: pip install flask stripe")
        return

    app = Flask(__name__)
    api_key = os.environ.get("STRIPE_SECRET_KEY", "sk_test_placeholder")
    webhook_secret = os.environ.get("STRIPE_WEBHOOK_SECRET", "whsec_placeholder")
    stripe.api_key = api_key
    ledger_path = Path("out/stripe/ledger.jsonl")

    @app.route("/stripe/webhook", methods=["POST"])
    def webhook():
        payload = request.data
        sig_header = request.headers.get("Stripe-Signature", "")
        try:
            event = stripe.Webhook.construct_event(payload, sig_header, webhook_secret)
        except Exception:
            abort(400)

        if event.get("type") == "checkout.session.completed":
            session = event["data"]["object"]
            record = {
                "event": event["type"],
                "event_id": event.get("id"),
                "session_id": session.get("id"),
                "payment_status": session.get("payment_status"),
                "amount_total": session.get("amount_total", 0) / 100.0,
                "currency": session.get("currency", "").upper(),
                "customer_email": session.get("customer_email"),
                "metadata": session.get("metadata", {}),
                "received_at": datetime.now(timezone.utc).isoformat(),
            }
            ledger_path.parent.mkdir(parents=True, exist_ok=True)
            with ledger_path.open("a", encoding="utf-8") as f:
                f.write(json.dumps(record) + "\n")

            sow_number = record["metadata"].get("sow_number", "unknown")
            print(f"✅ Deposit paid — SOW {sow_number} — {record['currency']} ${record['amount_total']:,.2f}")

        return {"received": True}, 200

    print("🚀 Starting Stripe Webhook listener on port 4242...")
    app.run(port=4242, host="0.0.0.0")

if __name__ == "__main__":
    run_app()
