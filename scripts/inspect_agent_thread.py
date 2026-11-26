import subprocess

VPS = "root@2.25.238.185"

def run():
    # 1. Search database for thread id
    sql = "SELECT table_name FROM information_schema.tables WHERE table_schema='public';"
    res = subprocess.run(["ssh", VPS, f'docker exec -i twenty-db psql -U postgres -d postiz -t -A -c "{sql}"'], capture_output=True, text=True)
    tables = [t.strip() for t in res.stdout.splitlines() if t.strip()]
    print("Tables in postiz db:", tables)

    # 2. Check for mastra tables or thread tables
    target_tables = [t for t in tables if any(k in t.lower() for k in ['mastra', 'thread', 'message', 'copilot', 'agent'])]
    print("Agent-related tables:", target_tables)

    for tbl in target_tables:
        q = f'SELECT * FROM "{tbl}" LIMIT 5;'
        res_t = subprocess.run(["ssh", VPS, f'docker exec -i twenty-db psql -U postgres -d postiz -c "{q}"'], capture_output=True, text=True)
        print(f"\n--- Table: {tbl} ---")
        print(res_t.stdout[:500])

if __name__ == "__main__":
    run()
