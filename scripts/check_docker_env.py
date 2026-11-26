import subprocess, json

VPS = "root@2.25.238.185"

def run():
    # Docker inspect to check env passed to container
    res = subprocess.run(["ssh", VPS, "docker inspect techstarz101-postiz"], capture_output=True, text=True)
    d = json.loads(res.stdout)
    env_list = d[0]["Config"]["Env"]
    openai_vars = [e for e in env_list if "OPENAI" in e]
    print("OPENAI env in running container inspect:", openai_vars if openai_vars else "NONE FOUND")
    
    # Check the env_file: does the env_file= directive mean Docker reads it at startup only?
    res2 = subprocess.run(["ssh", VPS, "cat /opt/postiz/docker-compose.yml"], capture_output=True, text=True)
    print("\ndocker-compose.yml:")
    print(res2.stdout)

if __name__ == "__main__":
    run()
