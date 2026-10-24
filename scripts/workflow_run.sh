#!/usr/bin/env bash
# workflow_run.sh — universal service workflow runner
# Usage: workflow_run.sh <service_id> <sow_number> <quote_path> <client_path> [sow_path]
set -euo pipefail

SERVICE="${1:?Usage: workflow_run.sh <service_id> <sow_number> <quote_path> <client_path> [sow_path]}"
SOW="${2:?}"
QUOTE="${3:?}"
CLIENT="${4:?}"
SOW_PATH="${5:-out/sows/${SOW}.pdf}"

WORKFLOW_FILE="workflows/${SERVICE}.yaml"
[ -f "$WORKFLOW_FILE" ] || { echo "❌ Missing workflow: $WORKFLOW_FILE"; exit 1; }

# Always init status first (idempotent — last one wins if a phase crashes)
python3 scripts/workflow_status.py init \
  --sow "$SOW" --service "$SERVICE" --workflow "$SERVICE" || python scripts/workflow_status.py init \
  --sow "$SOW" --service "$SERVICE" --workflow "$SERVICE"

# Run workflow; capture exit code; finalize status on failure
set +e
if command -v agent-company-ai >/dev/null 2>&1; then
  agent-company-ai run "$SERVICE" \
    --inputs "{\"sow_number\": \"$SOW\", \"quote_path\": \"$QUOTE\", \"client_path\": \"$CLIENT\", \"sow_path\": \"$SOW_PATH\"}"
  RC=$?
else
  python -m runtime run "$SERVICE" \
    --inputs "{\"sow_number\": \"$SOW\", \"quote_path\": \"$QUOTE\", \"client_path\": \"$CLIENT\", \"sow_path\": \"$SOW_PATH\"}"
  RC=$?
fi
set -e

if [ $RC -ne 0 ]; then
  python3 scripts/workflow_status.py finish \
    --sow "$SOW" --status failed --error "workflow exited rc=$RC" || python scripts/workflow_status.py finish \
    --sow "$SOW" --status failed --error "workflow exited rc=$RC" || true
  echo "❌ Workflow $SERVICE failed for SOW $SOW (rc=$RC)"
  exit $RC
fi

echo "✅ Workflow $SERVICE completed for SOW $SOW"
