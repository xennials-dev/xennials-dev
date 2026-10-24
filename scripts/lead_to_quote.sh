#!/usr/bin/env bash
# lead_to_quote.sh — orchestrate one inbound lead end-to-end
set -euo pipefail
LEAD_FILE="${1:?Usage: $0 lead.json}"

python3 scripts/lead_to_quote.py "$LEAD_FILE" "$@"
