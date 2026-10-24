#!/usr/bin/env bash
set -euo pipefail
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
pip install pyyaml jinja2 weasyprint stripe python-dateutil
echo "✅ Setup complete. Activate with: source .venv/bin/activate"
