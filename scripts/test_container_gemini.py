import subprocess

VPS = "root@2.25.238.185"

def test():
    node_script = """
const OpenAI = require('/app/node_modules/openai').default;
const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: process.env.OPENAI_BASE_URL
});
async function main() {
    try {
        const resp = await client.chat.completions.create({
            model: 'gpt-4.1',
            messages: [{ role: 'user', content: 'Say hello in 3 words' }]
        });
        console.log('CONTAINER_TO_LITELLM_OK:', resp.choices[0].message.content);
    } catch (e) {
        console.error('CONTAINER_TO_LITELLM_FAIL:', e.message);
    }
}
main();
"""
    # Write script inside container and run
    write_cmd = f"docker exec -i techstarz101-postiz node -e \"{node_script}\""
    res = subprocess.run(["ssh", VPS, write_cmd], capture_output=True, text=True)
    print("OUTPUT:", res.stdout.strip())
    if res.stderr.strip():
        print("STDERR:", res.stderr.strip())

if __name__ == "__main__":
    test()
