"""Rebuild every generated page, then run both checks."""
import pathlib, subprocess, sys
here = pathlib.Path(__file__).parent
for step in (["python", "build_en_lab.py"], ["python", "shell.py"], ["python", "read.py"], ["node", "make_site.js"], ["node", "test.js"], ["node", "topics-test.js"]):
    if subprocess.run(step, cwd=here).returncode:
        sys.exit(f"failed: {' '.join(step)}")
