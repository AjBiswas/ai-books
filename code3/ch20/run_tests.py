# book: no-run
import subprocess
import sys

r = subprocess.run([sys.executable, "-m", "pytest", "-q", "test_clean.py"], capture_output=True, text=True)
print(r.stdout.strip().splitlines()[-1])
