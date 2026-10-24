"""Load + validate workflow YAML with include resolution."""
from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

import yaml

from . import config


class WorkflowValidationError(Exception):
    pass


@dataclass
class Phase:
    id: str
    agent: str
    task: str
    tools: list[str] = field(default_factory=list)
    input: Any = None
    output: str | None = None
    on_failure: dict | None = None
    approval: dict | None = None
    sla: dict | None = None


@dataclass
class Workflow:
    workflow_id: str
    name: str
    metadata: dict
    inputs: dict
    guardrails: list
    phases: list[Phase]
    deliverables: list
    slas: list
    audit: dict
    on_failure: list
    raw: dict


# ── Include resolution ──────────────────────────────────────

def _inline_phases(phases: list, shared_dir: Path) -> list:
    out = []
    for item in phases:
        if isinstance(item, dict) and "include" in item:
            for rel in item["include"]:
                p = (shared_dir / Path(rel).name) if not Path(rel).is_absolute() \
                    else Path(rel)
                if not p.exists():
                    raise WorkflowValidationError(f"Include not found: {p}")
                with p.open(encoding="utf-8") as f:
                    sub = yaml.safe_load(f)
                if not isinstance(sub, list):
                    raise WorkflowValidationError(f"Include must be a list: {p}")
                out.extend(_inline_phases(sub, shared_dir))
        else:
            out.append(item)
    return out


# ── Public loaders ──────────────────────────────────────────

def load_workflow(path: Path) -> Workflow:
    if not path.exists():
        raise WorkflowValidationError(f"Workflow not found: {path}")
    with path.open(encoding="utf-8") as f:
        raw = yaml.safe_load(f)

    md = raw.get("metadata") or {}
    if "workflow_id" not in md:
        raise WorkflowValidationError(f"{path}: metadata.workflow_id required")

    phases_raw = raw.get("phases") or []
    if not phases_raw:
        raise WorkflowValidationError(f"{path}: phases required")

    phases_raw = _inline_phases(phases_raw, config.SHARED_DIR)

    phases = []
    seen_ids = set()
    for p in phases_raw:
        if not isinstance(p, dict):
            raise WorkflowValidationError(f"{path}: phase must be a mapping: {p!r}")
        pid = p.get("id")
        if not pid:
            raise WorkflowValidationError(f"{path}: phase.id required")
        if pid in seen_ids:
            raise WorkflowValidationError(f"{path}: duplicate phase id '{pid}'")
        seen_ids.add(pid)

        agent = p.get("agent")
        if not agent:
            raise WorkflowValidationError(f"{path}: phase '{pid}' missing agent")
        task = p.get("task")
        if not task:
            raise WorkflowValidationError(f"{path}: phase '{pid}' missing task")

        phases.append(Phase(
            id=pid, agent=agent, task=task,
            tools=p.get("tools") or [],
            input=p.get("input"),
            output=p.get("output"),
            on_failure=p.get("on_failure"),
            approval=p.get("approval"),
            sla=p.get("sla"),
        ))

    return Workflow(
        workflow_id=md["workflow_id"],
        name=md.get("name", md["workflow_id"]),
        metadata=md,
        inputs=raw.get("inputs") or {},
        guardrails=raw.get("guardrails") or [],
        phases=phases,
        deliverables=raw.get("deliverables") or [],
        slas=raw.get("slas") or [],
        audit=raw.get("audit") or {},
        on_failure=raw.get("on_failure") or [],
        raw=raw,
    )


def load_department() -> dict:
    if not config.DEPARTMENT_YAML.exists():
        raise WorkflowValidationError(
            f"Department YAML not found: {config.DEPARTMENT_YAML}")
    with config.DEPARTMENT_YAML.open(encoding="utf-8") as f:
        return yaml.safe_load(f)


def resolve_agent(department: dict, agent_name: str) -> dict:
    agents = department.get("agents") or {}
    if agent_name not in agents:
        raise WorkflowValidationError(f"Agent '{agent_name}' not in department YAML")
    return agents[agent_name]


def discover_workflows() -> list[Path]:
    if not config.WORKFLOWS_DIR.exists():
        return []
    return sorted(p for p in config.WORKFLOWS_DIR.glob("*.yaml")
                  if not p.name.startswith("_"))
