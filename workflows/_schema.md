# Service Workflow Runtime Contract

Every file in `workflows/{SERVICE_ID}.yaml` follows this schema.
`agent-company-ai` loads them via `agent-company-ai workflow load workflows/`.

## Required top-level keys

```yaml
metadata:          # identification
trigger:           # how it runs
inputs:            # what it needs (declared + validated before phase 1)
guardrails:        # global rules applied to every phase
phases:            # ordered list of {id, agent, task, tools?, output?, on_failure?}
deliverables:      # what the client receives
slas:              # timing promises
audit:             # where the audit trail lives
on_failure:        # what to do if any phase fails
```

## Input contract
Every service workflow accepts the same 5 inputs from kickoff_dispatch:

| Input | Type | Source | Used for |
| :--- | :--- | :--- | :--- |
| `quote_path` | path | `out/quotes/{service_id}-{lead_id}.json` | Pricing, scope, line items |
| `client_path` | path | `config/clients/{lead_id}.json` | Legal name, signatory, contacts |
| `sow_path` | path | `out/sows/{sow_number}.pdf` | Reference artifact |
| `sow_number` | string | `kickoff_record.metadata.sow_number` | Status file naming, audit correlation |
| `authorization_token_path` | path \| null | `out/kickoff/{sow_number}/authorization_token.sig` | Required for offensive phases |

The workflow must fail fast if any required input is missing or unreadable.

## Status file contract
Every workflow MUST write `out/service_runs/{sow_number}.json` at three points:

```json
// Phase 1 (init): status = running
{"sow_number": "20260101-VA-001-acme", "service_id": "VA-001",
 "status": "running", "started_at": "2026-01-01T15:45:00Z",
 "workflow_name": "VA-001", "current_phase": "init"}

// Each phase start: current_phase updates
{"...": "...", "current_phase": "recon", "phase_started_at": "..."}

// Phase final (finalize): status = completed | failed
{"...": "...", "status": "completed", "finished_at": "2026-01-05T18:30:00Z"}
```

`reconcile.py` reads this file to distinguish `DISPATCH_NO_RUN` from `SERVICE_RUN_FAILED` from clean completion.
