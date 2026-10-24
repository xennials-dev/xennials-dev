# ============================================================
# Makefile — One-Person AI Agency Cybersecurity Ops
# Every pipeline step in one place. Run `make help` to start.
# ============================================================

SHELL          := /bin/bash
.DEFAULT_GOAL  := help
.ONESHELL:

# ── Variables (override on the command line) ─────────────────
PYTHON         ?= python3
VENV           ?= .venv
PIP            := $(VENV)/bin/pip
PY             := $(VENV)/bin/python
CRM_PROVIDER   ?= hubspot

# Scope args — pass per-command, e.g. `make quote SERVICE=VA-001 IPS=40`
SERVICE        ?=
LEAD           ?=
QUOTE          ?=
CLIENT         ?=
SOW_NUMBER     ?=
SINCE          ?= 7 days ago

# ── Colours ──────────────────────────────────────────────────
BOLD   := $(shell tput bold   2>/dev/null || true)
DIM    := $(shell tput dim    2>/dev/null || true)
RESET  := $(shell tput sgr0   2>/dev/null || true)
GREEN  := $(shell tput setaf 2 2>/dev/null || true)
YELLOW := $(shell tput setaf 3 2>/dev/null || true)
RED    := $(shell tput setaf 1 2>/dev/null || true)
CYAN   := $(shell tput setaf 6 2>/dev/null || true)

.PHONY: help setup verify smoke lead quote sow stripe kickoff crm \
        reconcile reconcile-fix reconcile-json status clean check-env \
        legal-freeze legal-diff docs validate fixtures

# ────────────────────────────────────────────────────────────
# HELP
# ────────────────────────────────────────────────────────────
help:
	@echo "$(BOLD)One-Person AI Agency — Cybersecurity Ops$(RESET)"
	@echo "$(DIM)Run 'make <target>' from the repo root.$(RESET)"
	@echo ""
	@echo "$(BOLD)Setup$(RESET)"
	@echo "  setup              Create venv, install deps (one-time)"
	@echo "  check-env          Verify required env vars are set"
	@echo "  verify             Smoke-test all 10 SKUs load"
	@echo ""
	@echo "$(BOLD)Pipeline (inbound lead → paid engagement)$(RESET)"
	@echo "  lead LEAD=path     Full run: quote + SOW + Stripe + kickoff"
	@echo "  quote SERVICE=…    Ad-hoc quote (see args below)"
	@echo "  sow QUOTE=… CLIENT=…  Render a SOW PDF from a quote"
	@echo "  stripe QUOTE=… SOW_NUMBER=…  Generate deposit link"
	@echo "  kickoff SOW=…      Validate + CRM + dispatch + notify"
	@echo "  crm                Sync latest kickoff record to CRM"
	@echo ""
	@echo "$(BOLD)Audit$(RESET)"
	@echo "  reconcile          Full audit report"
	@echo "  reconcile-fix      Audit + attempt auto-remediation"
	@echo "  reconcile-json     JSON output (for CI/automation)"
	@echo "  status             One-glance state of recent engagements"
	@echo ""
	@echo "$(BOLD)Legal & Compliance$(RESET)"
	@echo "  legal-freeze       Tag current templates as legal-approved-v1"
	@echo "  legal-diff         Show changes since last legal freeze"
	@echo "  docs               Validate department YAML"
	@echo ""
	@echo "$(BOLD)Housekeeping$(RESET)"
	@echo "  fixtures           Create sample leads/clients for testing"
	@echo "  smoke              End-to-end test with fixtures"
	@echo "  clean              Wipe out/ (keeps config/, fixtures/)"
	@echo ""
	@echo "$(BOLD)Quote scope args (per SERVICE):$(RESET)"
	@echo "  VA-001:        IPS=40 AUTHENTICATED=1"
	@echo "  PT-WEB-002:    ROLES=5 ENDPOINTS=120 API=1 AUTH_COMPLEXITY=sso"
	@echo "  PT-NET-003:    HOSTS=120 AD=1 CLOUD=1"
	@echo "  RF-004:        APS=15 SITES=2 BLE_ZIGBEE=1 SDR=1 ONSITE_DAYS=2"
	@echo "  COMP-005:      FRAMEWORKS=2 EVIDENCE_AUTOMATION=1"
	@echo "  MSSP-006:      TIER=pro ASSETS=30"
	@echo "  IR-007:        FAST_RESPONSE=1"
	@echo "  PHISH-008:     EMPLOYEES=250 CAMPAIGN_WEEKS=6"
	@echo "  CODE-009:      LOC=80000 LANGUAGES=2 IAC_REVIEW=1"
	@echo "  IOT-010:       DEVICES=25 FIRMWARE_EXTRACTION=1 CLOUD_APP=1"

# ────────────────────────────────────────────────────────────
# SETUP
# ────────────────────────────────────────────────────────────
setup:
	@echo "$(CYAN)Setting up venv…$(RESET)"
	python3 -m venv $(VENV)
	$(PIP) install --upgrade pip
	$(PIP) install pyyaml jinja2 weasyprint stripe requests python-dateutil
	@chmod +x scripts/*.sh scripts/*.py 2>/dev/null || true
	@echo "$(GREEN)✅ Setup complete. Activate with: source $(VENV)/bin/activate$(RESET)"

check-env:
	@missing=0
	@for v in STRIPE_SECRET_KEY STRIPE_WEBHOOK_SECRET HUBSPOT_ACCESS_TOKEN; do \
	  if [ -z "$${!v:-}" ]; then \
	    echo "$(YELLOW)⚠ $(RED)$$v$(RESET) is not set"; \
	    missing=1; \
	  else \
	    echo "$(GREEN)✅$(RESET) $$v"; \
	  fi \
	done
	@[ $$missing -eq 0 ] || (echo ""; echo "$(YELLOW)Set these in .env or your shell. See README → Environment variables.$(RESET)" && exit 1)

verify:
	@echo "$(CYAN)Verifying all 10 SKUs load…$(RESET)"
	./scripts/verify_quotes.sh

# ────────────────────────────────────────────────────────────
# PIPELINE — inbound lead → paid engagement
# ────────────────────────────────────────────────────────────
lead:
	@if [ -z "$(LEAD)" ]; then \
	  echo "$(RED)ERROR:$(RESET) LEAD=path/to/lead.json is required"; \
	  echo "   Example: make lead LEAD=fixtures/lead-va-001.json"; \
	  exit 1; \
	fi
	@echo "$(CYAN)Processing lead: $(LEAD)$(RESET)"
	./scripts/lead_to_quote.sh "$(LEAD)"
	@echo ""
	@echo "$(GREEN)✅ Lead processed.$(RESET)"
	@echo "$(YELLOW)👉 REVIEW the draft at out/leads/$$(basename $(LEAD) .json)/response_draft.md before sending.$(RESET)"

quote:
	@if [ -z "$(SERVICE)" ]; then \
	  echo "$(RED)ERROR:$(RESET) SERVICE=… is required"; \
	  exit 1; \
	fi
	@args=""; \
	for pair in "IPS:ips" "ROLES:roles" "ENDPOINTS:endpoints" \
	            "HOSTS:hosts" "APS:aps" "SITES:sites" "DEVICES:devices" \
	            "EMPLOYEES:employees" "LOC:loc" "LANGUAGES:languages" \
	            "PROTOCOLS:protocols" "FRAMEWORKS:frameworks" \
	            "ASSETS:assets" "CAMPAIGN_WEEKS:campaign_weeks" \
	            "ONSITE_DAYS:onsite_days" "TIER:tier" \
	            "AUTH_COMPLEXITY:auth_complexity"; do \
	  envvar="$${pair%%:*}"; arg="$${pair##*:}"; \
	  val="$${!envvar:-}"; \
	  [ -n "$$val" ] && args="$$args --$$arg $$val"; \
	done; \
	for flag in AUTHENTICATED COMPLIANCE RUSH API PROD EXTERNAL_ONLY AD CLOUD \
	            BLE_ZIGBEE SDR EVIDENCE_AUTOMATION AUDITOR_PREP ANNUAL_PREPAY \
	            FAST_RESPONSE FORENSICS_ADDON TRAINING_MODULES IAC_REVIEW \
	            LICENSE_REVIEW FIRMWARE_EXTRACTION CLOUD_APP; do \
	  arg="$$(echo $$flag | tr 'A-Z' 'a-z')"; \
	  val="$${!flag:-}"; \
	  [ "$$val" = "1" ] && args="$$args --$$arg"; \
	done; \
	mkdir -p out/quotes; \
	SOW="$(SERVICE)-$$(date +%s)"; \
	$(PY) scripts/quote.py --service "$(SERVICE)" $$args --json > "out/quotes/$$SOW.json"; \
	echo "$(GREEN)✅ Quote saved: out/quotes/$$SOW.json$(RESET)"; \
	$(PY) scripts/quote.py --service "$(SERVICE)" $$args

sow:
	@if [ -z "$(QUOTE)" ] || [ -z "$(CLIENT)" ]; then \
	  echo "$(RED)ERROR:$(RESET) QUOTE= and CLIENT= are required"; \
	  exit 1; \
	fi
	@service="$${SERVICE:-$$(basename $(QUOTE) | cut -d- -f1,2)}"; \
	sow_num="$(SOW_NUMBER)"; \
	if [ -z "$$sow_num" ]; then \
	  sow_num="$$(date +%Y%m%d)-$$service-$$(basename $(CLIENT) .json)"; \
	fi; \
	$(PY) scripts/render_sow.py \
	  --quote "$(QUOTE)" \
	  --client "$(CLIENT)" \
	  --service "$$service" \
	  --out "out/sows/$$sow_num.html" \
	  --md; \
	echo "$(GREEN)✅ SOW: out/sows/$$sow_num.html$(RESET)"

stripe:
	@if [ -z "$(QUOTE)" ] || [ -z "$(SOW_NUMBER)" ]; then \
	  echo "$(RED)ERROR:$(RESET) QUOTE= and SOW_NUMBER= are required"; \
	  exit 1; \
	fi
	@if [ -z "$${STRIPE_SECRET_KEY:-}" ]; then \
	  echo "$(YELLOW)⚠ STRIPE_SECRET_KEY not set — using offline mode$(RESET)"; \
	  $(PY) scripts/stripe_link.py --quote "$(QUOTE)" \
	    --client "$${CLIENT:-config/clients/acme-corp.json}" \
	    --sow-number "$(SOW_NUMBER)" --offline; \
	else \
	  $(PY) scripts/stripe_link.py --quote "$(QUOTE)" \
	    --client "$${CLIENT:-config/clients/acme-corp.json}" \
	    --sow-number "$(SOW_NUMBER)"; \
	fi

kickoff:
	@if [ -z "$(SOW)" ] && [ -z "$(SOW_NUMBER)" ]; then \
	  echo "$(RED)ERROR:$(RESET) SOW_NUMBER= or SOW= is required"; \
	  exit 1; \
	fi
	sow="$${SOW_NUMBER:-$(SOW)}"; \
	echo "$(CYAN)Kickoff: $$sow$(RESET)"; \
	$(PY) scripts/kickoff_validate.py && \
	$(PY) scripts/kickoff_dispatch.py && \
	$(PY) scripts/crm_sync.py && \
	$(PY) scripts/kickoff_notify.py --sow-number "$$sow" --dry-run

crm:
	CRM_PROVIDER=$(CRM_PROVIDER) $(PY) scripts/crm_sync.py

# ────────────────────────────────────────────────────────────
# AUDIT
# ────────────────────────────────────────────────────────────
reconcile:
	@$(PY) scripts/reconcile.py --since "$$(date -d '$(SINCE)' +%Y-%m-%d 2>/dev/null || date -v-7d +%Y-%m-%d 2>/dev/null || echo '')"

reconcile-fix:
	@$(PY) scripts/reconcile.py --since "$$(date -d '$(SINCE)' +%Y-%m-%d 2>/dev/null || date -v-7d +%Y-%m-%d 2>/dev/null || echo '')" --fix

reconcile-json:
	@mkdir -p out/reports
	@$(PY) scripts/reconcile.py --since "$$(date -d '$(SINCE)' +%Y-%m-%d 2>/dev/null || date -v-7d +%Y-%m-%d 2>/dev/null || echo '')" --json --out out/reports/reconcile-latest.json
	@echo "$(GREEN)✅ Report: out/reports/reconcile-latest.json$(RESET)"

status:
	@echo "$(BOLD)Pipeline status$(RESET)"
	@echo "$(DIM)─── Paid sessions ───$(RESET)"
	@if [ -f out/stripe/ledger.jsonl ]; then \
	  paid=$$(grep -c '"payment_status": "paid"' out/stripe/ledger.jsonl 2>/dev/null || echo 0); \
	  echo "  $${paid} paid"; \
	else echo "  (no ledger yet)"; fi
	@echo "$(DIM)─── Kickoffs ───$(RESET)"
	@find out/kickoff -name 'kickoff_record.json' 2>/dev/null | wc -l | xargs -I{} echo "  {} kickoff records"
	@echo "$(DIM)─── SOWs ───$(RESET)"
	@find out/sows -name '*.html' 2>/dev/null | wc -l | xargs -I{} echo "  {} SOW documents"
	@echo "$(DIM)─── Quotes ───$(RESET)"
	@find out/quotes -name '*.json' 2>/dev/null | wc -l | xargs -I{} echo "  {} quotes"
	@echo ""
	@$(MAKE) --no-print-directory reconcile SINCE="30 days ago" 2>/dev/null | tail -n 5 || true

# ────────────────────────────────────────────────────────────
# LEGAL & COMPLIANCE
# ────────────────────────────────────────────────────────────
legal-freeze:
	@git add templates/sow.html.j2 templates/sow.md.j2 config/sow_branding.yaml
	@git commit -m "legal: freeze MSA boilerplate v1 (counsel approved)"
	@git tag -f legal-approved-v1
	@echo "$(GREEN)✅ Tagged legal-approved-v1$(RESET)"
	@echo "$(YELLOW)Any future changes to legal clauses require re-review.$(RESET)"

legal-diff:
	@if ! git rev-parse legal-approved-v1 >/dev/null 2>&1; then \
	  echo "$(RED)No legal-approved-v1 tag. Run 'make legal-freeze' first.$(RESET)"; \
	  exit 1; \
	fi
	@echo "$(BOLD)Changes to frozen legal templates since legal-approved-v1:$(RESET)"
	@git diff legal-approved-v1 -- templates/sow.html.j2 templates/sow.md.j2 config/sow_branding.yaml || true

docs:
	@if [ -f config/cybersec-department.yaml ]; then \
	  $(PY) -c "import yaml,sys; yaml.safe_load(open('config/cybersec-department.yaml')); print('$(GREEN)✅ cybersec-department.yaml valid$(RESET)')"; \
	else echo "$(YELLOW)⚠ config/cybersec-department.yaml not found$(RESET)"; fi

# ────────────────────────────────────────────────────────────
# FIXTURES & SMOKE
# ────────────────────────────────────────────────────────────
fixtures:
	@mkdir -p fixtures config/clients
	@echo "$(GREEN)✅ Fixtures ready$(RESET)"

smoke:
	@if [ ! -f fixtures/lead-va-001.json ]; then $(MAKE) --no-print-directory fixtures; fi
	@echo "$(CYAN)Running end-to-end smoke test…$(RESET)"
	./scripts/smoke.sh

# ────────────────────────────────────────────────────────────
# HOUSEKEEPING
# ────────────────────────────────────────────────────────────
clean:
	@echo "$(YELLOW)⚠ This will delete out/ entirely. Ctrl-C to abort, ENTER to continue…$(RESET)"
	@read -r confirm
	rm -rf out
	@echo "$(GREEN)✅ out/ cleared$(RESET)"
