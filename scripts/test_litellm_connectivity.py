import subprocess

VPS = "root@2.25.238.185"

def run():
    # Test 1: Container reaching host on 172.17.0.1:4000
    script = "fetch('http://172.17.0.1:4000/health/readiness').then(r=>r.json()).then(d=>console.log('CONN_OK:', JSON.stringify(d))).catch(e=>console.error('CONN_ERR:', e.message))"
    res = subprocess.run(["ssh", VPS, f'docker exec techstarz101-postiz node -e "{script}"'], capture_output=True, text=True)
    print("Test 172.17.0.1 stdout:", res.stdout.strip())
    print("Test 172.17.0.1 stderr:", res.stderr.strip())

    # Test 2: If 172.17.0.1 is blocked, test 172.16.1.1 (host IP)
    script2 = "fetch('http://172.16.1.1:4000/health/readiness').then(r=>r.json()).then(d=>console.log('CONN_OK:', JSON.stringify(d))).catch(e=>console.error('CONN_ERR:', e.message))"
    res2 = subprocess.run(["ssh", VPS, f'docker exec techstarz101-postiz node -e "{script2}"'], capture_output=True, text=True)
    print("Test 172.16.1.1 stdout:", res2.stdout.strip())
    print("Test 172.16.1.1 stderr:", res2.stderr.strip())

if __name__ == "__main__":
    run()
