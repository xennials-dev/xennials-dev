#!/usr/bin/env bash
# verify_quotes.sh — smoke-test all 10 SKUs load & price correctly
set -euo pipefail

python3 scripts/verify_quotes.py
