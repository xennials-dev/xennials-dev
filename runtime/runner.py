"""Workflow execution engine."""
from __future__ import annotations

import json
import traceback
from pathlib import Path

from . import config, llm, approvals, status
from .jinja_env import RunContext
from .loader import (
    Workflow, WorkflowValidationError, Phase,
    load_department, load_workflow, resolve_agent,
)
from . import tools as tool_runner


class PausedForApproval(Exception):
    def __init__(self, sow: str, phase_id: str):
        self.sow = sow
        self.phase_id = phase_id
        super().__init__(f"Workflow paused for approval at phase '{phase_id}'")


class WorkflowFailed(Exception):
    def __init__(self, phase_id: str, reason: str):
        self.phase_id = phase_id
        self.reason = reason
        super().__init__(f"Phase '{phase_id}' failed: {reason}")


class WorkflowRunner:

    def __init__(self, workflow: Workflow, department: dict,
                 mode: str = "stub", dry_run: bool = False,
                 skip_approvals: bool = False):
        self.workflow = workflow
        self.department = department
        self.mode = mode
        self.dry_run = dry_run
        self.skip_approvals = skip_approvals
        self.ctx = RunContext(
            inputs={}, metadata=workflow.metadata, workflow_vars=workflow.raw.get("vars"),
        )
        self.sow = ""

    # ── Public ──────────────────────────────────────────────

    def run(self, inputs: dict) -> int:
        # 1. Validate inputs against schema
        self._validate_inputs(inputs)
        self.ctx.inputs = inputs
        self.sow = inputs["sow_number"]

        # 2. Check existing approval state (in case this is a resume)
        approved_phases: set[str] = set()
        if self.skip_approvals:
            approved_phases = {p.id for p in self.workflow.phases if p.approval}

        # 3. Init status
        config.audit(f"run START {self.workflow.workflow_id} sow={self.sow} mode={self.mode}")
        (config.engagement_dir(self.sow) / "inputs.json").write_text(json.dumps(inputs, indent=2), encoding="utf-8")
        if not self.dry_run:
            status.init(self.sow, self.workflow.workflow_id, self.workflow.workflow_id)

        try:
            for phase in self.workflow.phases:
                self._run_phase(phase, approved_phases)
        except PausedForApproval as e:
            status.paused(self.sow, str(e), e.phase_id)
            config.audit(f"run PAUSED {self.workflow.workflow_id} sow={self.sow} phase={e.phase_id}")
            return config.EXIT_PAUSED
        except WorkflowFailed as e:
            status.finish(self.sow, "failed", error=e.reason)
            config.audit(f"run FAILED {self.workflow.workflow_id} sow={self.sow} phase={e.phase_id} reason={e.reason}")
            return config.EXIT_FAIL
        except Exception as e:
            status.finish(self.sow, "failed",
                          error=f"{type(e).__name__}: {e}")
            config.audit(f"run CRASH {self.workflow.workflow_id} sow={self.sow} err={e}")
            traceback.print_exc()
            return config.EXIT_FAIL

        status.finish(self.sow, "completed",
                      deliverables=self.workflow.deliverables)
        config.audit(f"run COMPLETE {self.workflow.workflow_id} sow={self.sow}")
        return config.EXIT_OK

    # ── Internals ───────────────────────────────────────────

    def _validate_inputs(self, inputs: dict) -> None:
        required = [
            k for k, v in (self.workflow.inputs or {}).items()
            if isinstance(v, dict) and v.get("required") and not v.get("default")
        ]
        missing = [k for k in required if k not in inputs or inputs[k] in (None, "")]
        if missing:
            raise WorkflowValidationError(
                f"Missing required inputs for {self.workflow.workflow_id}: {missing}"
            )
        # Validate paths that say "exists"
        for k, spec in (self.workflow.inputs or {}).items():
            if not isinstance(spec, dict):
                continue
            if spec.get("validate") == "exists" and k in inputs and inputs[k]:
                if not Path(inputs[k]).exists():
                    raise WorkflowValidationError(
                        f"Input '{k}' must exist: {inputs[k]}")
        # Guardrail: authorization token required?
        if "require_authorization_token" in (self.workflow.guardrails or []):
            if not inputs.get("authorization_token_path"):
                raise WorkflowValidationError(
                    f"{self.workflow.workflow_id} requires authorization_token_path")

    def _run_phase(self, phase: Phase, approved_phases: set[str]) -> None:
        agent = resolve_agent(self.department, phase.agent)

        # 1. Render task + output path
        task = self.ctx.render(phase.task)
        output_path = self.ctx.render_path(phase.output) if phase.output else None

        # 2. Approval gate (before execution)
        if phase.approval and phase.approval.get("required") \
                and phase.id not in approved_phases:
            if approvals.check(self.sow, phase.id) != "approved":
                approvals.request(
                    self.sow, phase.id,
                    reason=self.ctx.render(
                        phase.approval.get("note") or f"Phase '{phase.id}' requires approval."),
                    approver_role=phase.approval.get("approver_role", "provider"),
                    timeout_hours=int(phase.approval.get("timeout_hours", 48)),
                )
                raise PausedForApproval(self.sow, phase.id)

        # 3. Status: phase started
        if not self.dry_run:
            status.phase_started(self.sow, phase.id, agent=phase.agent)
        config.audit(f"phase START {self.sow}/{phase.id} agent={phase.agent} mode={self.mode}")

        # 4. Execute tools
        tool_results = []
        for tname in (phase.tools or []):
            if self.dry_run:
                config.audit(f"phase TOOL-SKIP {self.sow}/{phase.id} tool={tname} (dry-run)")
                continue
            config.audit(f"phase TOOL {self.sow}/{phase.id} tool={tname}")
            result = tool_runner.execute(tname, self.ctx, self.mode)
            tool_results.append(result)

        if tool_results and not self.dry_run:
            tool_runner.save_results(self.sow, phase.id, tool_results)

        # 5. Compose user prompt for LLM
        user_prompt = self._compose_user_prompt(phase, task, tool_results)

        # 6. Call LLM
        if self.dry_run:
            content = f"# [DRY RUN]\n\nWould call LLM with {len(user_prompt)} chars.\n\nTask:\n{task[:300]}"
            llm_resp = llm.LLMResponse(provider="dry-run", model="none", content=content)
        else:
            llm_resp = llm.generate(
                system=agent.get("system_prompt", ""),
                user=user_prompt,
            )

        if llm_resp.error:
            self._handle_failure(
                phase, f"LLM error: {llm_resp.error}",
                tool_results, dry_run=self.dry_run,
            )

        # 7. Write output
        if output_path:
            status_file = (config.SERVICE_RUNS_DIR / f"{self.sow}.json").resolve()
            if output_path.resolve() != status_file:
                raw_out = (phase.output or "").strip()
                is_dir = raw_out.endswith(("/", "\\")) or (output_path.exists() and output_path.is_dir())
                header = (
                    f"<!-- runtime: phase={phase.id} agent={phase.agent} "
                    f"provider={llm_resp.provider} model={llm_resp.model} "
                    f"mode={self.mode} -->\n"
                )
                if is_dir:
                    output_path.mkdir(parents=True, exist_ok=True)
                    target_file = output_path / f"{phase.id}.md"
                    target_file.write_text(header + llm_resp.content, encoding="utf-8")
                else:
                    output_path.parent.mkdir(parents=True, exist_ok=True)
                    output_path.write_text(header + llm_resp.content, encoding="utf-8")

        # 8. Record + status
        self.ctx.add_phase_output(phase.id, output_path or Path(""), {
            "provider": llm_resp.provider,
            "model": llm_resp.model,
            "tokens_in": llm_resp.tokens_in,
            "tokens_out": llm_resp.tokens_out,
            "tools_run": [r.to_dict() for r in tool_results],
            "output": str(output_path) if output_path else None,
        })
        if not self.dry_run:
            status.phase_finished(self.sow, phase.id)
        config.audit(f"phase COMPLETE {self.sow}/{phase.id}")

    def _compose_user_prompt(self, phase: Phase, task: str,
                             tool_results: list) -> str:
        lines = [f"# Phase: {phase.id}", "", "## Task", task, ""]

        if phase.input:
            lines.append("## Inputs")
            for ip in (phase.input if isinstance(phase.input, list) else [phase.input]):
                rendered = self.ctx.render(ip)
                lines.append(f"- `{rendered}`")
            lines.append("")

        if phase.output:
            lines.append(f"## Output target\n`{self.ctx.render(phase.output)}`\n")

        if tool_results:
            lines.append("## Tool results")
            for r in tool_results:
                lines.append(f"### {r.tool} ({r.mode}, {r.status})")
                if r.command:
                    lines.append(f"Command: `{r.command}`")
                if r.stdout:
                    lines.append("Stdout:")
                    lines.append(f"```\n{r.stdout[:3000]}\n```")
                if r.stderr:
                    lines.append(f"Stderr: `{r.stderr[:500]}`")
                if r.note:
                    lines.append(f"Note: {r.note}")
                lines.append("")

        if self.ctx.phase_outputs:
            lines.append("## Prior phase outputs")
            for pid, path in self.ctx.phase_outputs.items():
                lines.append(f"- {pid} → `{path}`")
            lines.append("")

        lines.append("## Instructions")
        lines.append(
            "Produce the deliverable for this phase. Output only the content "
            "that belongs in the output target. Do not invent data — if a tool "
            "was skipped or returned no evidence, state that explicitly rather "
            "than fabricating findings."
        )
        return "\n".join(lines)

    def _handle_failure(self, phase: Phase, reason: str,
                        tool_results: list, dry_run: bool) -> None:
        spec = phase.on_failure or {}
        action = spec.get("action", "abort")
        max_retries = int(spec.get("max_retries", 0))

        config.audit(f"phase FAIL {self.sow}/{phase.id} action={action} reason={reason}")

        if not dry_run:
            status.phase_finished(self.sow, phase.id, status="error", error=reason)

        if action == "continue_and_warn":
            config.audit(f"phase CONTINUE-AND-WARN {self.sow}/{phase.id}")
            return
        if action == "notify_provider":
            config.audit(f"phase NOTIFY-PROVIDER {self.sow}/{phase.id}")
            # Best-effort: write a notification file (kickoff_notify handled externally)
            note = config.engagement_dir(self.sow) / "failure_notifications" / f"{phase.id}.md"
            note.parent.mkdir(parents=True, exist_ok=True)
            note.write_text(
                f"# Failure notification\n\n"
                f"- SOW: {self.sow}\n- Phase: {phase.id}\n"
                f"- Reason: {reason}\n"
                f"- Message: {spec.get('message', '')}\n",
                encoding="utf-8"
            )
            raise WorkflowFailed(phase.id, reason)
        if action == "retry":
            # The runner's caller handles retries by re-invoking; for now, fail
            raise WorkflowFailed(phase.id, f"{reason} (retries exhausted: {max_retries})")
        # default: abort
        raise WorkflowFailed(phase.id, reason)


# ── Public helper ───────────────────────────────────────────

def run_workflow(workflow_id: str, inputs: dict,
                 mode: str = "stub", dry_run: bool = False,
                 skip_approvals: bool = False) -> int:
    # Discover the workflow file
    from .loader import discover_workflows
    candidates = [p for p in discover_workflows()
                  if p.stem.upper() == workflow_id.upper()]
    if not candidates:
        print(f"❌ No workflow found for '{workflow_id}'")
        return config.EXIT_INVALID

    workflow = load_workflow(candidates[0])
    department = load_department()
    runner = WorkflowRunner(workflow, department, mode=mode,
                            dry_run=dry_run, skip_approvals=skip_approvals)
    return runner.run(inputs)
