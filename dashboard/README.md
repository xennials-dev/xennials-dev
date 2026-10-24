# Dashboard

Live engagement status for the One-Person AI Agency cybersecurity operations.

## Run

```bash
# Local dev (bind to 127.0.0.1 — safe)
python dashboard/app.py

# Custom port
FLASK_PORT=8080 python dashboard/app.py

# LAN access (only with auth)
FLASK_HOST=0.0.0.0 DASHBOARD_PASSWORD=changeme python dashboard/app.py
```

Open `http://127.0.0.1:8080`.

## What it shows

| Page | Contents |
| :--- | :--- |
| `/` | Metrics, engagement table, filters, audit alerts |
| `/engagement/<sow>` | Timeline, phases, tool runs, approvals, deliverables |
| `/reconcile` | Full reconciliation report (from `out/reports/reconcile-latest.json`) |

## APIs

| Endpoint | Purpose |
| :--- | :--- |
| `/api/stats` | Aggregated metrics |
| `/api/engagements` | Full engagement list (JSON) |
| `/api/engagement/<sow>` | Single engagement |
| `/api/reconcile` | Latest reconcile report |

## Data sources

The dashboard is read-only — it never modifies `out/`. It scans:

```text
out/service_runs/*.json           → engagement list
out/quotes/*.json                 → pricing + currency
out/kickoff/*/kickoff_record.json  → client + deposit
out/engagements/*/approvals/      → approval gates
out/engagements/*/tool_runs/      → tool execution evidence
out/reports/reconcile-latest.json → audit state
```

## Production deployment

### Behind nginx + basic auth:

```nginx
location /dashboard/ {
    auth_basic "Agency";
    auth_basic_user_file /etc/nginx/.htpasswd;
    proxy_pass http://127.0.0.1:8080/;
}
```

### Behind Cloudflare Access / Tailscale:

```bash
FLASK_HOST=127.0.0.1 FLASK_PORT=8080 python dashboard/app.py &
tailscale serve --bg 8080
# Dashboard now at https://<machine>.<tailnet>.ts.net
```

### As a systemd service:

```ini
# /etc/systemd/system/agency-dashboard.service
[Unit]
Description=Agency Ops Dashboard
After=network.target

[Service]
Type=simple
User=agency
WorkingDirectory=/srv/agency
Environment="FLASK_HOST=127.0.0.1"
Environment="FLASK_PORT=8080"
Environment="DASHBOARD_PASSWORD=${DASHBOARD_PASSWORD}"
ExecStart=/srv/agency/.venv/bin/python dashboard/app.py
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

## Security notes

- **Never expose without auth.** Set `DASHBOARD_PASSWORD` before any non-localhost binding.
- **Read-only by design.** No endpoint writes to `out/` — statuses are updated by workflows, not by the dashboard.
- **No client secrets exposed.** The dashboard reads quotes/client names but does not read `config/clients/*.json` bodies.
- **Auto-refresh every 60s** via `<meta http-equiv="refresh">` — no WebSocket or polling loop.
