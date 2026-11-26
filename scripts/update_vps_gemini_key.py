import subprocess

VPS = "root@2.25.238.185"
GEMINI_KEY = "AQ.Ab8RN6IOGjVsaa1YOwPd0Y_fT9gyFT3tIApVI-UCX4jqK1AH5Q"

ENV_CONTENT = f"""# LiteLLM Environment Variables
PORT=4000
HOST=0.0.0.0
LITELLM_MASTER_KEY=sk-techstarz101-litellm-proxy-key
GEMINI_API_KEY={GEMINI_KEY}
"""

CONFIG_YAML = f"""model_list:
  - model_name: gpt-4.1
    litellm_params:
      model: gemini/gemini-2.5-flash
      api_key: os.environ/GEMINI_API_KEY
  - model_name: gpt-5.2
    litellm_params:
      model: gemini/gemini-2.5-flash
      api_key: os.environ/GEMINI_API_KEY
  - model_name: gpt-4o
    litellm_params:
      model: gemini/gemini-2.5-flash
      api_key: os.environ/GEMINI_API_KEY
  - model_name: gpt-4o-mini
    litellm_params:
      model: gemini/gemini-2.5-flash
      api_key: os.environ/GEMINI_API_KEY
  - model_name: ollama-fallback
    litellm_params:
      model: ollama/mistral-nemo
      api_base: http://127.0.0.1:11434
  - model_name: lmstudio-fallback
    litellm_params:
      model: openai/local-model
      api_base: http://127.0.0.1:1234/v1
      api_key: lm-studio
  - model_name: chatgpt-image-latest
    litellm_params:
      model: gemini/imagen-3.0-generate-002
      api_key: os.environ/GEMINI_API_KEY

router_settings:
  fallbacks:
    - gpt-4.1: [ollama-fallback, lmstudio-fallback]
    - gpt-5.2: [ollama-fallback, lmstudio-fallback]
    - gpt-4o: [ollama-fallback, lmstudio-fallback]

general_settings:
  master_key: sk-techstarz101-litellm-proxy-key
"""

def update():
    import os
    tmp_env = "scripts/tmp_litellm_env"
    tmp_cfg = "scripts/tmp_litellm_cfg.yaml"
    with open(tmp_env, "w", newline="\n") as f:
        f.write(ENV_CONTENT)
    with open(tmp_cfg, "w", newline="\n") as f:
        f.write(CONFIG_YAML)

    print("Uploading .env and config.yaml to VPS...")
    subprocess.run(["scp", tmp_env, f"{VPS}:/opt/litellm/.env"], check=True)
    subprocess.run(["scp", tmp_cfg, f"{VPS}:/opt/litellm/config.yaml"], check=True)
    
    os.remove(tmp_env)
    os.remove(tmp_cfg)

    print("Restarting litellm-proxy.service...")
    cmd = "systemctl restart litellm-proxy && sleep 3 && systemctl status litellm-proxy --no-pager"
    res = subprocess.run(["ssh", VPS, cmd], capture_output=True, text=True)
    print(res.stdout)
    if res.stderr:
        print("STDERR:", res.stderr)

if __name__ == "__main__":
    update()
