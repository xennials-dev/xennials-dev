import requests
import json
import sys

url = "http://127.0.0.1:4000/v1/chat/completions"
headers = {
    "Authorization": "Bearer sk-techstarz101-litellm-proxy-key",
    "Content-Type": "application/json"
}
data = {
    "model": "gpt-4.1",
    "messages": [{"role": "user", "content": "Respond with the single word: PONG"}],
    "max_tokens": 10
}

try:
    resp = requests.post(url, headers=headers, json=data, timeout=30)
    print("STATUS:", resp.status_code)
    print("BODY:", resp.text)
except Exception as e:
    print("ERROR:", e)
