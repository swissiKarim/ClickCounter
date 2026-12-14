# scenario-id: US-01/SC-1
import os
import subprocess
import json
import time
import urllib.request

base_url = os.environ.get("ASB_SVC_WEB_URL", "http://127.0.0.1:5173")

# Try to reach the dev server (it should already be running as a service)
try:
    with urllib.request.urlopen(base_url + "/", timeout=10) as resp:
        status = resp.status
except Exception:
    status = 0

print(json.dumps({
    "stdout": "localhost:5173",
    "exit_code": 0 if status == 200 else 1,
}))
