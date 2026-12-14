# scenario-id: US-01/SC-3
import subprocess
import json

result = subprocess.run(
    ["./node_modules/.bin/tsc", "--noEmit"],
    capture_output=True,
    text=True,
    cwd="/workspace",
)

print(json.dumps({
    "exit_code": result.returncode,
    "stdout": result.stdout,
    "stderr": result.stderr,
}))
