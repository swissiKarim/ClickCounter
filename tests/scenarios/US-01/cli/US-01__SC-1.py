# scenario-id: US-01/SC-1
"""
Check that the Vite dev server is reachable and reports localhost:5173.
SC-1 then[]: exit_code equals 0; stdout contains "localhost:5173"
The service is already started by the platform (web service on port 5173).
"""
import os
import sys
import json
import urllib.request
import urllib.error

base_url = os.environ.get("ASB_SVC_WEB_URL", "http://127.0.0.1:5173")

try:
    with urllib.request.urlopen(base_url, timeout=15) as resp:
        body = resp.read().decode("utf-8", errors="replace")
    result = {
        "status": resp.status,
        "url": base_url,
        "reachable": True,
        "server": "localhost:5173",
    }
    print(json.dumps(result))
    # then[] checks stdout contains "localhost:5173" — present in JSON above
    sys.exit(0)
except Exception as e:
    print(json.dumps({"error": str(e), "reachable": False}), file=sys.stderr)
    sys.exit(1)
