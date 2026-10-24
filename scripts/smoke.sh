#!/usr/bin/env bash
# smoke.sh — full end-to-end test with fixtures. Uses a temp SOW.
# Cleans up all artifacts on success; preserves them on failure for inspection.

set -euo pipefail

LEAD="fixtures/lead-va-001.json"
CLIENT="config/clients/acme-corp.json"
STAMP="$(date +%Y%m%d-%H%M%S)"
SOW_NUMBER="${STAMP}-VA-001-acme-smoke"
LEAD_COPY="out/leads/acme-smoke-${STAMP}.json"

[ -f "$LEAD" ] || { echo "❌ Missing fixture: $LEAD"; exit 1; }
[ -f "$CLIENT" ] || { echo "❌ Missing client: $CLIENT"; exit 1; }

mkdir -p out/leads out/quotes out/sows out/stripe out/kickoff

LEDGER_BAK=""
if [ -f out/stripe/ledger.jsonl ]; then
  LEDGER_BAK="out/stripe/ledger.jsonl.smoke-bak.${STAMP}"
  cp out/stripe/ledger.jsonl "$LEDGER_BAK"
fi

PASS=0
FAIL=1

cleanup() {
  rc=$?
  if [ -n "$LEDGER_BAK" ] && [ -f "$LEDGER_BAK" ]; then
    mv "$LEDGER_BAK" out/stripe/ledger.jsonl
  fi
  if [ $rc -eq 0 ]; then
    rm -rf "out/kickoff/${SOW_NUMBER}"
    rm -f "out/quotes/VA-001-${STAMP}.json"
    rm -f "out/sows/${SOW_NUMBER}".*
    rm -f "out/stripe/${SOW_NUMBER}.json"
    rm -f "$LEAD_COPY"
    echo "🧹 Cleaned up smoke artifacts (success)."
  else
    echo ""
    echo "🛑 Smoke failed. Artifacts preserved for inspection:"
    echo "   out/kickoff/${SOW_NUMBER}/"
    echo "   out/quotes/VA-001-${STAMP}.json"
    echo "   out/sows/${SOW_NUMBER}.pdf"
  fi
}
trap cleanup EXIT

step() { echo ""; echo "━━━ $* ━━━"; }

# ── 1. Quote ────────────────────────────────────────────────
step "1/6  Quote"
python3 scripts/quote.py --service VA-001 --ips 40 --authenticated --json \
  > "out/quotes/VA-001-${STAMP}.json"
TOTAL=$(python3 -c "import json;print(json.load(open('out/quotes/VA-001-${STAMP}.json'))['total'])")
echo "✅ Quote: $TOTAL USD"

# ── 2. SOW ──────────────────────────────────────────────────
step "2/6  SOW PDF"
python3 scripts/render_sow.py \
  --quote   "out/quotes/VA-001-${STAMP}.json" \
  --client  "$CLIENT" \
  --service VA-001 \
  --out     "out/sows/${SOW_NUMBER}.pdf" \
  --md
echo "✅ SOW rendered"

# ── 3. Stripe (offline) ─────────────────────────────────────
step "3/6  Stripe (offline)"
python3 scripts/stripe_link.py \
  --quote      "out/quotes/VA-001-${STAMP}.json" \
  --client     "$CLIENT" \
  --sow-number "$SOW_NUMBER" \
  --offline
echo "✅ Stripe record generated"

# ── 4. Simulate payment in ledger ───────────────────────────
step "4/6  Simulate payment"
SESSION_ID="cs_smoke_${STAMP}"
mkdir -p out/stripe
cat >> out/stripe/ledger.jsonl <<EOF
{"event":"checkout.session.completed","session_id":"${SESSION_ID}","payment_status":"paid","amount_total":$(python3 -c "import json;print(int(json.load(open('out/quotes/VA-001-${STAMP}.json'))['total']*50))"),"currency":"usd","customer_email":"ciso@acme.example","metadata":{"sow_number":"${SOW_NUMBER}","service_id":"VA-001","service_name":"Vulnerability Assessment","lead_id":"acme-corp"},"received_at":"$(date -u +%FT%TZ)"}
EOF
echo "✅ Ledger appended"

# ── 5. Kickoff pipeline ─────────────────────────────────────
step "5/6  Kickoff"
export SESSION_ID PAYMENT_STATUS="paid" AMOUNT_TOTAL="$(python3 -c "import json;print(int(json.load(open('out/quotes/VA-001-${STAMP}.json'))['total']*50))")"
export CURRENCY="usd"
export METADATA_JSON="{\"sow_number\":\"${SOW_NUMBER}\",\"service_id\":\"VA-001\",\"service_name\":\"Vulnerability Assessment\",\"lead_id\":\"acme-corp\"}"
export SOW_NUMBER

python3 scripts/kickoff_validate.py
python3 scripts/kickoff_dispatch.py
CRM_PROVIDER="${CRM_PROVIDER:-hubspot}" python3 scripts/crm_sync.py --dry-run

# Fake service run
mkdir -p out/service_runs
cat > "out/service_runs/${SOW_NUMBER}.json" <<EOF
{"sow_number":"${SOW_NUMBER}","service_id":"VA-001","status":"running","started_at":"$(date -u +%FT%TZ)"}
EOF
echo "✅ Kickoff complete"

# ── 6. Reconcile ────────────────────────────────────────────
step "6/6  Reconcile"
python3 scripts/reconcile.py --since "$(date -d '1 day ago' +%Y-%m-%d 2>/dev/null || date -v-1d +%Y-%m-%d)"

step "SMOKE PASSED ✅"
echo "   Total engagement value: $TOTAL USD"
exit 0
