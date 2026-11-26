import subprocess, json

VPS = "root@2.25.238.185"

def get_history():
    script = """
const fetch = globalThis.fetch;
async function main() {
    try {
        const res = await fetch('http://localhost:3000/copilot/e1fb15bb-6b1b-4eb4-859a-8d660592d8ad/list');
        const text = await res.text();
        console.log(text);
    } catch(e) {
        console.error(e);
    }
}
main();
"""
    cmd = f'docker exec -i techstarz101-postiz node -e "{script}"'
    r = subprocess.run(["ssh", VPS, cmd], capture_output=True, text=True)
    print("OUTPUT:", r.stdout[:3000])

if __name__ == "__main__":
    get_history()
