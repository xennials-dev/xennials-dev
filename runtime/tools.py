"""Tool execution: shell | manual | llm | stub."""
from __future__ import annotations

import json
import shlex
import subprocess
from dataclasses import dataclass
from pathlib import Path

import yaml

from . import config
from .jinja_env import RunContext


@dataclass
class ToolResult:
    tool: str
    type: str
    mode: str
    status: str
    command: str | None = None
    stdout: str = ""
    stderr: str = ""
    exit_code: int | None = None
    note: str = ""

    def to_dict(self) -> dict:
        return self.__dict__


_CACHE: dict | None = None


def _registry() -> dict:
    global _CACHE
    if _CACHE is None:
        with config.TOOLS_REGISTRY.open(encoding="utf-8") as f:
            _CACHE = yaml.safe_load(f)["tools"]
    return _CACHE


def list_tools() -> list[dict]:
    return [{"name": k, **v} for k, v in sorted(_registry().items())]


def execute(tool_name: str, ctx: RunContext, mode: str) -> ToolResult:
    """Execute a tool by name under the given mode (stub | real)."""
    tools = _registry()
    if tool_name not in tools:
        return ToolResult(tool=tool_name, type="unknown", mode=mode,
                          status="unknown_tool",
                          note=f"Tool '{tool_name}' not in registry.")

    spec = tools[tool_name]
    ttype = spec.get("type", "llm")

    # Stub mode: never execute, always return a stub marker
    if mode == "stub":
        cmd = None
        if ttype == "shell" and "command" in spec:
            try:
                cmd = ctx.render(spec["command"])
            except Exception:
                cmd = spec["command"]
        return ToolResult(
            tool=tool_name, type=ttype, mode="stub", status="skipped",
            command=cmd, note="Stub mode — command not executed.",
        )

    # Real mode
    if ttype == "shell":
        if "command" not in spec:
            return ToolResult(tool=tool_name, type=ttype, mode="real",
                              status="no_command",
                              note="Shell tool declared without command template.")
        cmd = ctx.render(spec["command"])
        timeout = int(spec.get("timeout_sec", config.TOOL_TIMEOUT_SEC))
        try:
            proc = subprocess.run(
                cmd, shell=True, capture_output=True,
                text=True, timeout=timeout,
            )
            return ToolResult(
                tool=tool_name, type=ttype, mode="real",
                status="ok" if proc.returncode == 0 else "error",
                command=cmd, stdout=proc.stdout[-8000:],
                stderr=proc.stderr[-2000:], exit_code=proc.returncode,
            )
        except subprocess.TimeoutExpired:
            return ToolResult(tool=tool_name, type=ttype, mode="real",
                              status="timeout", command=cmd,
                              note=f"Exceeded {timeout}s timeout.")
        except Exception as e:
            return ToolResult(tool=tool_name, type=ttype, mode="real",
                              status="exception", command=cmd,
                              note=str(e))

    if ttype == "manual":
        return ToolResult(tool=tool_name, type=ttype, mode="real",
                          status="manual_required",
                          note=spec.get("note", "Human action required."))

    # llm / stub types: no external process
    return ToolResult(tool=tool_name, type=ttype, mode="real",
                      status="noop", note="LLM-only tool.")


def save_results(sow: str, phase_id: str, results: list[ToolResult]) -> Path:
    """Persist tool results alongside the phase output."""
    d = config.engagement_dir(sow) / "tool_runs"
    d.mkdir(parents=True, exist_ok=True)
    out = d / f"{phase_id}.json"
    out.write_text(json.dumps([r.to_dict() for r in results], indent=2), encoding="utf-8")
    return out
