"""LLM clients: stub (default) | ollama | claude | openai-compatible."""
from __future__ import annotations

import json
import os
import textwrap
from dataclasses import dataclass

import requests

from . import config


@dataclass
class LLMResponse:
    provider: str
    model: str
    content: str
    tokens_in: int | None = None
    tokens_out: int | None = None
    error: str | None = None


# ── Public API ──────────────────────────────────────────────

def generate(*, system: str, user: str, provider: str | None = None) -> LLMResponse:
    provider = (provider or config.DEFAULT_LLM).lower()
    if provider == "stub":
        return _stub(system, user)
    if provider == "ollama":
        return _ollama(system, user)
    if provider == "claude":
        return _claude(system, user)
    if provider in ("openai", "openai-compat", "local"):
        return _openai(system, user)
    return LLMResponse(provider=provider, model="", content="",
                       error=f"Unknown LLM provider: {provider}")


# ── Stub (deterministic, no network) ───────────────────────

def _stub(system: str, user: str) -> LLMResponse:
    """Deterministic demo output — never calls out."""
    excerpt = user.strip()
    if len(excerpt) > 800:
        excerpt = excerpt[:800] + "\n…(truncated)"
    body = textwrap.dedent(f"""\
        # [STUB LLM RESPONSE]

        **Provider:** stub  **Model:** none

        ## System prompt (agent persona)
        {system.strip()[:400]}{'…' if len(system.strip()) > 400 else ''}

        ## Task received
        {excerpt}

        ## Simulated analysis

        This is a stub response generated without an LLM. In production
        (`LLM_PROVIDER=ollama` or `=claude`), this block would contain:

        - Reasoned analysis from the agent's persona
        - Interpretation of tool outputs (if tools ran)
        - Structured content matching the phase's declared output target

        **Assertions made by the runtime:**
        - The phase executed successfully
        - Downstream phases can consume this file
        - No hallucinations possible (nothing claimed beyond the input)

        ## Recommendation
        Configure a real LLM to replace this stub:
        ```bash
        export LLM_PROVIDER=ollama OLLAMA_MODEL=llama3.2
        # or
        export LLM_PROVIDER=claude ANTHROPIC_API_KEY=sk-ant-…
        ```
    """)
    return LLMResponse(provider="stub", model="none", content=body)


# ── Ollama (local, free) ───────────────────────────────────

def _ollama(system: str, user: str) -> LLMResponse:
    url = config.DEFAULT_OLLAMA_URL.rstrip("/") + "/api/chat"
    payload = {
        "model": config.DEFAULT_OLLAMA_MODEL,
        "messages": [
            {"role": "system", "content": system},
            {"role": "user", "content": user},
        ],
        "stream": False,
        "options": {"temperature": 0.2},
    }
    try:
        r = requests.post(url, json=payload, timeout=config.LLM_TIMEOUT_SEC)
        r.raise_for_status()
        data = r.json()
        return LLMResponse(
            provider="ollama",
            model=config.DEFAULT_OLLAMA_MODEL,
            content=data.get("message", {}).get("content", ""),
            tokens_in=data.get("prompt_eval_count"),
            tokens_out=data.get("eval_count"),
        )
    except requests.RequestException as e:
        return LLMResponse(provider="ollama", model=config.DEFAULT_OLLAMA_MODEL,
                           content="", error=str(e))


# ── Claude (Anthropic SDK) ─────────────────────────────────

def _claude(system: str, user: str) -> LLMResponse:
    try:
        import anthropic  # type: ignore
    except ImportError:
        return LLMResponse(provider="claude", model="", content="",
                           error="anthropic not installed: pip install anthropic")

    api_key = os.environ.get("ANTHROPIC_API_KEY")
    if not api_key:
        return LLMResponse(provider="claude", model="", content="",
                           error="ANTHROPIC_API_KEY not set")

    client = anthropic.Anthropic(api_key=api_key)
    try:
        resp = client.messages.create(
            model=config.DEFAULT_CLAUDE_MODEL,
            max_tokens=4096,
            system=system,
            messages=[{"role": "user", "content": user}],
        )
        content = "".join(b.text for b in resp.content if hasattr(b, "text"))
        return LLMResponse(
            provider="claude",
            model=config.DEFAULT_CLAUDE_MODEL,
            content=content,
            tokens_in=resp.usage.input_tokens,
            tokens_out=resp.usage.output_tokens,
        )
    except Exception as e:
        return LLMResponse(provider="claude", model=config.DEFAULT_CLAUDE_MODEL,
                           content="", error=str(e))


# ── OpenAI-compatible (llama.cpp, vLLM, LM Studio, etc.) ───

def _openai(system: str, user: str) -> LLMResponse:
    url = config.DEFAULT_OPENAI_URL.rstrip("/") + "/chat/completions"
    headers = {"Content-Type": "application/json"}
    if (key := os.environ.get("OPENAI_API_KEY")):
        headers["Authorization"] = f"Bearer {key}"
    payload = {
        "model": config.DEFAULT_OPENAI_MODEL,
        "messages": [
            {"role": "system", "content": system},
            {"role": "user", "content": user},
        ],
        "temperature": 0.2,
    }
    try:
        r = requests.post(url, json=payload, headers=headers,
                          timeout=config.LLM_TIMEOUT_SEC)
        r.raise_for_status()
        data = r.json()
        return LLMResponse(
            provider="openai",
            model=config.DEFAULT_OPENAI_MODEL,
            content=data["choices"][0]["message"]["content"],
            tokens_in=data.get("usage", {}).get("prompt_tokens"),
            tokens_out=data.get("usage", {}).get("completion_tokens"),
        )
    except (requests.RequestException, KeyError, IndexError) as e:
        return LLMResponse(provider="openai", model=config.DEFAULT_OPENAI_MODEL,
                           content="", error=str(e))
