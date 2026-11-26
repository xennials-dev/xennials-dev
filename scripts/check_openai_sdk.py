import subprocess

VPS = "root@2.25.238.185"

def run():
    # Get openai npm package version
    res = subprocess.run([
        "ssh", VPS,
        "docker exec techstarz101-postiz node -e \"console.log(require('/app/node_modules/openai/package.json').version)\""
    ], capture_output=True, text=True)
    print("OpenAI version:", res.stdout.strip(), res.stderr.strip())

    # Test if OPENAI_BASE_URL env var is consumed by openai SDK
    res2 = subprocess.run([
        "ssh", VPS,
        "docker exec techstarz101-postiz node -e \"const OpenAI=require('/app/node_modules/openai').default; const c=new OpenAI(); console.log('baseURL:', c.baseURL)\""
    ], capture_output=True, text=True)
    print("Default baseURL (no env):", res2.stdout.strip(), res2.stderr.strip())

    # Test with explicit env
    res3 = subprocess.run([
        "ssh", VPS,
        "docker exec -e OPENAI_API_KEY=sk-test -e OPENAI_BASE_URL=http://172.16.1.1:4000/v1 techstarz101-postiz node -e \"const OpenAI=require('/app/node_modules/openai').default; const c=new OpenAI(); console.log('baseURL:', c.baseURL)\""
    ], capture_output=True, text=True)
    print("baseURL with env override:", res3.stdout.strip(), res3.stderr.strip())

if __name__ == "__main__":
    run()
