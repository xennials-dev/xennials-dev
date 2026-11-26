import requests
import json

BASE_URL = "http://2.25.238.185:4200"

def test_login():
    s = requests.Session()
    res = s.post(f"{BASE_URL}/api/auth/login", json={
        "provider": "local",
        "email": "tfisher@techstarz101.com",
        "password": "Techstarz101!2026"
    })
    print("Login status:", res.status_code)
    if res.status_code == 200 or res.status_code == 201:
        print("Logged in successfully. Cookies:", s.cookies.get_dict())
        
        # Check threads list
        res_list = s.get(f"{BASE_URL}/api/copilot/list")
        print("\nCopilot threads:", res_list.status_code, res_list.text)

        # Check the specific thread
        thread_id = "e1fb15bb-6b1b-4eb4-859a-8d660592d8ad"
        res_t = s.get(f"{BASE_URL}/api/copilot/{thread_id}/list")
        print(f"\nThread {thread_id} status:", res_t.status_code)
        try:
            data = res_t.json()
            messages = data.get("messages", [])
            print(f"Total messages in thread: {len(messages)}")
            for idx, m in enumerate(messages):
                role = m.get("role", "unknown")
                content = m.get("content", "")
                print(f"  [{idx}] {role.upper()}: {str(content)[:200]}")
        except Exception as e:
            print("Response text:", res_t.text[:500])

if __name__ == "__main__":
    test_login()
