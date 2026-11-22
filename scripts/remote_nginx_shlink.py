#!/usr/bin/env python3
import re
import sys

NGINX_CONF = "/etc/nginx/sites-available/techstarz101.com"

with open(NGINX_CONF, "r", encoding="utf-8") as f:
    text = f.read()

# Strip any existing /go/ block
text = re.sub(r"\s*# Shlink Link Shortener[\s\S]*?location /go/[\s\S]*?\}\n", "\n", text)

# Insert clean /go/ block before n8n block
target = "    # n8n Workflow Engine reverse proxy"
shlink_block = """    # Shlink Link Shortener & Attribution Engine
    location /go/ {
        proxy_pass http://127.0.0.1:8090/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

"""

if target in text:
    text = text.replace(target, shlink_block + target)
else:
    print("Error: target marker not found in nginx config", file=sys.stderr)
    sys.exit(1)

with open(NGINX_CONF, "w", encoding="utf-8") as f:
    f.write(text)

print("Successfully updated nginx configuration.")

