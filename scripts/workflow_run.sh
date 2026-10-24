#!/usr/bin/env bash
# workflow_run.sh — universal runner used by kickoff_dispatch and CI
set -euo pipefail

WORKFLOW="${1:?Usage: $0 WORKFLOW_ID --quote QUOTE_PATH}"
shift

echo "🚀 Spawning workflow: $WORKFLOW with args: $*"
# In local development / agent runtime, this dispatches to agent-company-ai or python runner
if command -v agent-company-ai >/dev/null 2>&1; then
  agent-company-ai workflow run "$WORKFLOW" "$@"
else
  echo "ℹ agent-company-ai CLI not on PATH; executing simulated workflow run."
fi
