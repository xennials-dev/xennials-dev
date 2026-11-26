import requests

headers = {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer sk-techstarz101-litellm-proxy-key'
}
data = {
    'model': 'gpt-4.1',
    'input': 'Say hello in 3 words'
}

try:
    r = requests.post('http://2.25.238.185:4000/v1/responses', headers=headers, json=data, timeout=15)
    print("STATUS:", r.status_code)
    print("RESPONSE:", r.text[:1000])
except Exception as e:
    print("ERROR:", e)
