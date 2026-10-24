"""Jinja2 environment shared by runtime + CLI rendering."""
from __future__ import annotations

import datetime as dt
import json
import os
from pathlib import Path

from jinja2 import Environment, Undefined


def _read_json(path: str | Path) -> dict:
    p = Path(path)
    if not p.exists():
        return {}
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return {}


def _basename(path: str | Path) -> str:
    return Path(path).name


def make_env() -> Environment:
    env = Environment(
        undefined=Undefined,
        autoescape=False,          # we're rendering tasks, not HTML
        trim_blocks=True,
        lstrip_blocks=True,
        keep_trailing_newline=True,
    )
    env.filters["read_json"] = _read_json
    env.filters["basename"] = _basename
    env.filters["dirname"] = lambda p: str(Path(p).parent)
    env.filters["default_if_empty"] = lambda v, d="": v if v else d
    env.filters["iso8601"] = lambda v: str(v)
    env.globals["now"] = lambda: dt.datetime.now(dt.timezone.utc).isoformat()
    return env


class RunContext:
    """Dict-like container of all render vars for a workflow run."""

    def __init__(self, inputs: dict, metadata: dict, workflow_vars: dict | None = None):
        self.inputs = inputs or {}
        self.metadata = metadata or {}
        self.vars = workflow_vars or {}
        self.phase_outputs: dict[str, str] = {}
        self.phase_results: dict[str, dict] = {}
        now = dt.datetime.now(dt.timezone.utc)
        self.run = {
            "id": now.strftime("%Y%m%d-%H%M%S"),
            "date": now.strftime("%Y-%m-%d"),
            "week": now.strftime("%G-W%V"),
            "timestamp": now.isoformat(),
        }
        self.env = {k: v for k, v in os.environ.items()
                    if k.isupper() and not k.startswith(("AWS_", "STRIPE_", "SMTP_"))}

    def as_dict(self) -> dict:
        d = dict(self.inputs)
        if "sow_number" in self.inputs and "lead_id" not in d:
            parts = str(self.inputs["sow_number"]).split("-", 2)
            if len(parts) == 3:
                d["lead_id"] = parts[2]
        d.update({
            "inputs": self.inputs,
            "metadata": self.metadata,
            "vars": self.vars,
            "run": self.run,
            "env": self.env,
            "phase_outputs": self.phase_outputs,
            "phases": self.phase_results,
            "deliverables_json": json.dumps(self.metadata.get("deliverables", [])),
            "last_error": "",
        })
        return d

    def render(self, template: str) -> str:
        return make_env().from_string(template).render(**self.as_dict())

    def render_path(self, template: str) -> Path:
        return Path(self.render(template))

    def add_phase_output(self, phase_id: str, path: Path, result: dict | None = None) -> None:
        self.phase_outputs[phase_id] = str(path)
        if result is not None:
            self.phase_results[phase_id] = result
