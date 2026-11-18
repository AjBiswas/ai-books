"""Run every example in code3/ and record what it really does.

For each code3/chNN/NAME.py:
  - NAME.out.txt   what the program prints (stdout and any error message), from a real run
  - traces.json    for files marked "# book: trace": a line-by-line record of which line ran,
                   the variables in every active function, and the output so far. The book's
                   code-tracer animation plays these back, so it can never disagree with Python.
Markers (in a comment anywhere in the file):
  # book: trace      record a step-by-step trace
  # book: no-run     don't offer the in-browser Run button (needs a network, a local model, files...)
  # book: skip       don't run at all here (e.g. talks to a server); keep a hand-written NAME.out.txt
Run:  python book3/make_examples.py          (or with chapter numbers: python book3/make_examples.py 3 4)
"""
import io
import json
import os
import subprocess
import sys
import types

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CODE = os.path.join(ROOT, "code3")
TRACES = os.path.join(os.path.dirname(os.path.abspath(__file__)), "traces.json")
MAX_STEPS = 60


def short(v):
    if isinstance(v, types.FunctionType):
        return f"function {v.__name__}"
    if isinstance(v, type):
        return f"class {v.__name__}"
    if isinstance(v, types.GeneratorType):
        return "generator"
    r = repr(v)
    if type(v).__module__ not in ("builtins",) and " object at 0x" in r:
        attrs = getattr(v, "__dict__", {})
        r = f"{type(v).__name__}(" + ", ".join(f"{k}={short(x)}" for k, x in attrs.items()) + ")"
    return r if len(r) <= 60 else r[:57] + "..."


def trace(path):
    """Execute the file and record every line it runs (module level and inside its functions)."""
    src = open(path, encoding="utf-8").read()
    code = compile(src, path, "exec")
    out = io.StringIO()
    events = []
    g = {"__name__": "__main__"}

    def frames_of(frame):
        stack = []
        f = frame
        while f is not None:
            if f.f_code.co_filename == path:
                names = f.f_globals if f.f_code.co_name == "<module>" else f.f_locals
                vs = {k: short(v) for k, v in names.items()
                      if not k.startswith("__") and not isinstance(v, types.ModuleType)}
                stack.append({"fn": "main" if f.f_code.co_name == "<module>" else f.f_code.co_name, "vars": vs})
            f = f.f_back
        return stack[::-1]

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != path:
            return None
        if event in ("line", "return", "exception") and len(events) < MAX_STEPS + 1:
            events.append({"ev": event, "line": frame.f_lineno, "frames": frames_of(frame), "out": out.getvalue(),
                           "ret": short(arg) if event == "return" and frame.f_code.co_name != "<module>" else None})
        return tracer

    real = sys.stdout
    sys.stdout = out
    err = None
    sys.settrace(tracer)
    try:
        exec(code, g)
    except Exception as e:  # error demos: keep the trace up to the failure
        err = f"{type(e).__name__}: {e}"
    finally:
        sys.settrace(None)
        sys.stdout = real
    events.append({"ev": "end", "line": None, "frames": frames_of_final(g), "out": out.getvalue(), "ret": None})
    # step k = "line L ran"; show the state right after it ran
    steps = []
    for a, b in zip(events, events[1:]):
        if a["ev"] != "line":
            continue
        steps.append({"line": a["line"], "frames": b["frames"] or a["frames"], "out": b["out"],
                      "ret": b["ret"] if b["ev"] == "return" else None})
    lines = src.rstrip("\n").split("\n")
    skip = 0                                          # hide the "# book: ..." marker lines at the top
    while skip < len(lines) and lines[skip].startswith("# book:"):
        skip += 1
    for s in steps:
        s["line"] -= skip
    return {"code": lines[skip:], "steps": steps[:MAX_STEPS], "error": err}


def frames_of_final(g):
    return [{"fn": "main", "vars": {k: short(v) for k, v in g.items() if not k.startswith("__") and not isinstance(v, types.ModuleType)}}]


def main(chapters):
    traces = json.load(open(TRACES, encoding="utf-8")) if os.path.exists(TRACES) else {}
    n = 0
    for ch in sorted(os.listdir(CODE)):
        if not ch.startswith("ch") or (chapters and int(ch[2:]) not in chapters):
            continue
        for name in sorted(os.listdir(os.path.join(CODE, ch))):
            if not name.endswith(".py"):
                continue
            path = os.path.join(CODE, ch, name)
            src = open(path, encoding="utf-8").read()
            key = f"{ch}/{name[:-3]}"
            if "# book: skip" not in src:
                r = subprocess.run([sys.executable, "-I", "-X", "utf8", name], cwd=os.path.dirname(path), capture_output=True,
                                   text=True, encoding="utf-8", timeout=600, env={**os.environ, "PYTHONIOENCODING": "utf-8"})
                err = ""
                if r.returncode and r.stderr:        # error demos: the last line, or the whole traceback if asked
                    err = r.stderr.strip() if "# book: full-error" in src else r.stderr.strip().splitlines()[-1]
                    err = ("\n" if r.stdout and not r.stdout.endswith("\n") else "") + err
                text = (r.stdout + err).replace(os.path.dirname(path) + os.sep, "")   # show "file.py", not the full path on this machine
                open(path[:-3] + ".out.txt", "w", encoding="utf-8", newline="\n").write(text.rstrip("\n") + "\n")
                n += 1
            if "# book: trace" in src:
                cwd = os.getcwd()
                os.chdir(os.path.dirname(path))
                try:
                    traces[key] = trace(path)
                finally:
                    os.chdir(cwd)
    json.dump(traces, open(TRACES, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    print(f"ran {n} examples; {len(traces)} traces in {os.path.relpath(TRACES, ROOT)}")


if __name__ == "__main__":
    main({int(a) for a in sys.argv[1:]})
