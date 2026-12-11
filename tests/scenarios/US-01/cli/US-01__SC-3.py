# scenario-id: US-01/SC-3
"""
Check that TypeScript compilation completes without errors (exit code 0).
Runs: node_modules/.bin/tsc --noEmit
SC-3 then[]: exit_code equals 0
"""
import subprocess
import json
import sys
import os

# Find project root (4 levels up from this file)
project_root = os.path.dirname(
    os.path.dirname(
        os.path.dirname(
            os.path.dirname(os.path.abspath(__file__))
        )
    )
)

tsc_bin = os.path.join(project_root, "node_modules", ".bin", "tsc")

result = subprocess.run(
    [tsc_bin, "--noEmit"],
    capture_output=True,
    text=True,
    cwd=project_root,
)

print(json.dumps({
    "exit_code": result.returncode,
    "stdout": result.stdout,
    "stderr": result.stderr,
}))

sys.exit(result.returncode)
