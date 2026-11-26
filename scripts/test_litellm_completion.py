import subprocess

VPS = "root@2.25.238.185"

def test_completion():
    payload = '{"model": "gpt-4.1", "messages": [{"role": "user", "content": "Say hello!"}], "max_tokens": 20}'
    cmd = f"curl -s -X POST http://127.0.0.1:4000/v1/chat/completions -H 'Content-Type: application/json' -H 'Authorization: Bearer sk-techstarz101-litellm-proxy-key' -d '{payload}'"
    res = subprocess.run(["ssh", VPS, cmd], capture_output=True, text=True)
    print("STDOUT:", res.stdout)
    print("STDERR:", res.stderr)

if __name__ == "__main__":
    test_completion()
