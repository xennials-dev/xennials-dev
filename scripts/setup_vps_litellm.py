import subprocess
import os

VPS = "root@2.25.238.185"

CONFIG_YAML = """model_list:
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
  - model_name: ollama-model
    litellm_params:
      model: ollama/mistral-nemo
      api_base: http://127.0.0.1:11434
  - model_name: lmstudio-model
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
    - gpt-4.1: [ollama-model, lmstudio-model]
    - gpt-5.2: [ollama-model, lmstudio-model]

general_settings:
  master_key: sk-techstarz101-litellm-proxy-key
"""

SYSTEMD_SERVICE = """[Unit]
Description=LiteLLM Sovereign AI Proxy and Router
After=network.target

[Service]
Type=simple
User=root
WorkingDirectory=/opt/litellm
EnvironmentFile=-/opt/litellm/.env
ExecStart=/opt/litellm/venv/bin/litellm --config /opt/litellm/config.yaml --port 4000 --host 0.0.0.0
Restart=always
RestartSec=5
LimitNOFILE=65536

[Install]
WantedBy=multi-user.target
"""

ENV_FILE = """# LiteLLM Environment Variables
PORT=4000
HOST=0.0.0.0
LITELLM_MASTER_KEY=sk-techstarz101-litellm-proxy-key
GEMINI_API_KEY=AIzaSyDFfYrdtbwgDwnPlTXWy-CFRAPyWLxUL30
"""

def main():
    tmp_dir = os.path.join(os.path.dirname(__file__), "tmp_litellm")
    os.makedirs(tmp_dir, exist_ok=True)
    
    with open(os.path.join(tmp_dir, "config.yaml"), "w", newline="\n") as f:
        f.write(CONFIG_YAML)
        
    with open(os.path.join(tmp_dir, "litellm-proxy.service"), "w", newline="\n") as f:
        f.write(SYSTEMD_SERVICE)
        
    with open(os.path.join(tmp_dir, ".env"), "w", newline="\n") as f:
        f.write(ENV_FILE)
        
    print("Files prepared locally. Copying to VPS...")
    subprocess.run(["ssh", VPS, "mkdir -p /opt/litellm"], check=True)
    subprocess.run(["scp", os.path.join(tmp_dir, "config.yaml"), f"{VPS}:/opt/litellm/config.yaml"], check=True)
    subprocess.run(["scp", os.path.join(tmp_dir, ".env"), f"{VPS}:/opt/litellm/.env"], check=True)
    subprocess.run(["scp", os.path.join(tmp_dir, "litellm-proxy.service"), f"{VPS}:/etc/systemd/system/litellm-proxy.service"], check=True)
    
    print("Reloading systemd and restarting service...")
    cmd = "systemctl daemon-reload && systemctl enable litellm-proxy && systemctl restart litellm-proxy && sleep 3 && systemctl status litellm-proxy --no-pager"
    res = subprocess.run(["ssh", VPS, cmd], capture_output=True, text=True)
    print(res.stdout)
    if res.stderr:
        print("STDERR:", res.stderr)

if __name__ == "__main__":
    main()
