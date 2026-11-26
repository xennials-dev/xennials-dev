import subprocess
import json

VPS = "root@2.25.238.185"

def run():
    # Test 1: Health check
    res = subprocess.run(["ssh", VPS,
        "curl -s http://localhost:4200/api/health"
    ], capture_output=True, text=True)
    print("1. Postiz health:", res.stdout.strip()[:200])
    
    # Test 2: Check OPENAI env inside container
    res2 = subprocess.run(["ssh", VPS,
        "docker exec techstarz101-postiz node -e \"console.log('API_KEY:', process.env.OPENAI_API_KEY ? process.env.OPENAI_API_KEY.substring(0,20)+'...' : 'NOT_SET'); console.log('BASE_URL:', process.env.OPENAI_BASE_URL || 'NOT_SET')\""
    ], capture_output=True, text=True)
    print("2. Container env:", res2.stdout.strip())
    
    # Test 3: LiteLLM proxy still alive
    res3 = subprocess.run(["ssh", VPS,
        "curl -s http://127.0.0.1:4000/health/readiness"
    ], capture_output=True, text=True)
    print("3. LiteLLM proxy:", res3.stdout.strip())
    
    # Test 4: Check Postiz container logs for OPENAI warnings
    res4 = subprocess.run(["ssh", VPS,
        "docker logs techstarz101-postiz 2>&1 | grep -i 'openai\\|warm\\|warn' | tail -5"
    ], capture_output=True, text=True)
    print("4. Postiz OPENAI logs:", res4.stdout.strip())

if __name__ == "__main__":
    run()
