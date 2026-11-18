"""Build "Python, from Zero to AI" (Book 3).

Chapter sources live in src/chNN.html (opener story + article + one <script>), like Book 1.
Two placeholders make the book's code honest:
  <!--EX:chNN/name-->           -> an example block with the real file code3/chNN/name.py, a Run button
                                    (in-browser Python) and the real output from code3/chNN/name.out.txt
  B.trace("scA", "chNN/name")   -> the chapter script gets the recorded trace from traces.json
Run first:  python book3/make_examples.py      then:  python book3/build.py
The shared look and runtime (book.css, book.js) are copied from Book 1 on every build.
"""
import html
import json
import os
import re
import shutil

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
CODE = os.path.join(ROOT, "code3")

PARTS = [
    ("Part I", "First steps", "Pehle kadam"),
    ("Part II", "Organising data", "Data ko sajaana"),
    ("Part III", "Writing real programs", "Asli programs likhna"),
    ("Part IV", "Python for data and AI", "Data aur AI ke liye Python"),
    ("Part V", "Build with AI", "AI ke saath banao"),
]

# (num, part index, title en, title hi, subtitle en, subtitle hi)
CHAPTERS = [
    (1, 0, "Meet Python", "Python se Milo", "What it is, why AI speaks it, and your first program", "Yeh kya hai, AI ise kyun bolta hai, aur aapka pehla program"),
    (2, 0, "Values and Variables", "Values aur Variables", "Numbers, text, names as labels, and types", "Numbers, text, naam yaani label, aur types"),
    (3, 0, "Text: Strings", "Text: Strings", "Quotes, indexing, slicing, f-strings and string methods", "Quotes, indexing, slicing, f-strings aur string methods"),
    (4, 0, "Maths and Logic", "Hisaab aur Tark", "Operators, comparisons, True and False", "Operators, tulna, True aur False"),
    (5, 0, "Making Decisions", "Faisle Lena", "if, elif, else, and match", "if, elif, else, aur match"),
    (6, 0, "Loops", "Loops", "for, while, range, break and continue", "for, while, range, break aur continue"),
    (7, 1, "Lists", "Lists", "Ordered collections you can change", "Kram wale sangrah jinhe badal sakte ho"),
    (8, 1, "Tuples and Sets", "Tuples aur Sets", "Fixed records, unpacking, and unique items", "Tay records, unpacking, aur anokhe items"),
    (9, 1, "Dictionaries", "Dictionaries", "Keys and values: the shape of JSON and chat messages", "Keys aur values: JSON aur chat messages ka aakaar"),
    (10, 1, "Functions", "Functions", "def, parameters, return values and scope", "def, parameters, return values aur scope"),
    (11, 1, "More About Functions", "Functions ke Baare Mein Aur", "*args, **kwargs, recursion, lambdas, functions as values", "*args, **kwargs, recursion, lambdas, functions bhi values"),
    (12, 1, "Errors and Exceptions", "Errors aur Exceptions", "Reading tracebacks, try/except, raising your own", "Tracebacks padhna, try/except, apne errors uthaana"),
    (13, 1, "Files and JSON", "Files aur JSON", "Reading and writing files, paths, JSON, JSONL and CSV", "Files padhna-likhna, paths, JSON, JSONL aur CSV"),
    (14, 2, "Modules, Packages and pip", "Modules, Packages aur pip", "import, the standard library, pip and virtual environments", "import, standard library, pip aur virtual environments"),
    (15, 2, "Classes and Objects", "Classes aur Objects", "Bundling data and behaviour: build an Agent class", "Data aur behaviour ek saath: Agent class banao"),
    (16, 2, "Inheritance and Special Methods", "Inheritance aur Special Methods", "Subclasses, super(), __repr__, __len__ and dataclasses", "Subclasses, super(), __repr__, __len__ aur dataclasses"),
    (17, 2, "Comprehensions and Generators", "Comprehensions aur Generators", "One-line lists, and values made one at a time like streamed tokens", "Ek-line lists, aur streamed tokens jaisi ek-ek value"),
    (18, 2, "Decorators and Context Managers", "Decorators aur Context Managers", "Wrapping functions (@tool, @timer) and cleaning up with with", "Functions ko lapetna (@tool, @timer) aur with se safaai"),
    (19, 2, "Type Hints and Pydantic", "Type Hints aur Pydantic", "Saying what shape data has, and checking it", "Data ka aakaar batana, aur jaanchna"),
    (20, 2, "Testing and Debugging", "Testing aur Debugging", "assert, pytest, the debugger and logging", "assert, pytest, debugger aur logging"),
    (21, 3, "Talking to the Internet", "Internet se Baat", "HTTP, JSON APIs, and calling an LLM from Python", "HTTP, JSON APIs, aur Python se LLM bulaana"),
    (22, 3, "NumPy: Fast Numbers", "NumPy: Tez Numbers", "Arrays, shapes, vectorising, and cosine similarity for embeddings", "Arrays, shapes, vectorising, aur embeddings ke liye cosine similarity"),
    (23, 3, "Pandas: Tables of Data", "Pandas: Data ki Tables", "DataFrames, filtering, grouping, and analysing eval results", "DataFrames, filter, group, aur eval results ka vishleshan"),
    (24, 3, "Async and Concurrency", "Async aur Concurrency", "Doing many slow things at once: parallel API calls", "Kai dheeme kaam ek saath: parallel API calls"),
    (25, 4, "Project: A Chatbot with Memory", "Project: Memory wala Chatbot", "A command-line chatbot on your laptop model, step by step", "Laptop model par command-line chatbot, kadam-dar-kadam"),
    (26, 4, "Project: Your Own RAG and Agent", "Project: Apna RAG aur Agent", "Embeddings, retrieval and tools, built from what you learned", "Embeddings, retrieval aur tools, seekhi hui cheezon se"),
]

HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&family=JetBrains+Mono:wght@400;500;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap">
<script>(function(){{var r=document.documentElement,t=null;try{{t=localStorage.getItem("harness-book-theme")}}catch(e){{}}r.setAttribute("data-theme",t||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"))}})()</script>
<link rel="stylesheet" href="book.css">
<link rel="stylesheet" href="python.css">
</head>
<body>
<div class="page">
<div class="topbar">
  <div class="crumbs"><a href="index.html"><span class="l-en">Contents</span><span class="l-hi">Vishay-suchi</span></a><span>{part} · Chapter {nn}</span></div>
  <div class="langtog" role="group" aria-label="Language"><button type="button" data-setlang="en" aria-pressed="true">English</button><button type="button" data-setlang="hi" aria-pressed="false">Hinglish</button></div>
</div>
"""

OPENER = """<section class="opener col">
  <div class="eyebrow"><span class="l-en">Chapter {nn} · {part_en}</span><span class="l-hi">Chapter {nn} · {part_hi}</span></div>
  <h1><span class="l-en">{t_en}</span><span class="l-hi">{t_hi}</span></h1>
"""


def esc(s):
    return html.escape(s, quote=False)


def example(key):
    """<!--EX:chNN/name--> -> real code + Run button + real output."""
    path = os.path.join(CODE, key + ".py")
    src = open(path, encoding="utf-8").read()
    shown = "\n".join(l for l in src.rstrip("\n").split("\n") if not l.startswith("# book:")).strip("\n")
    outp = os.path.join(CODE, key + ".out.txt")
    if os.path.exists(outp):
        out = open(outp, encoding="utf-8").read().rstrip("\n")
    else:                                   # interactive programs ("skip") have no recorded output to show
        out = "" if "# book: skip" in src else "(run python book3/make_examples.py)"
    runnable = "0" if ("# book: no-run" in src or "# book: skip" in src) else "1"
    where = "" if runnable == "1" else ('<span><span class="l-en">run this one on your computer</span>'
                                        '<span class="l-hi">ise apne computer par chalao</span></span>')
    return (f'<div class="pyex" data-run="{runnable}"><div class="pyfile"><span>code3/{key}.py</span>{where}</div>'
            f'<pre class="pycode">{esc(shown)}</pre><div class="pybar"></div>'
            + (f'<div class="pyout-label"><span class="l-en">Output</span><span class="l-hi">Output</span></div>'
               f'<pre class="pyout">{esc(out)}</pre>' if out.strip() else '<pre class="pyout" hidden></pre>') + '</div>')


def build():
    for f in ("book.css", "book.js"):                       # one look and runtime for all books
        shutil.copy2(os.path.join(ROOT, "book2", f), os.path.join(HERE, f))
    tp = os.path.join(HERE, "traces.json")
    traces = json.load(open(tp, encoding="utf-8")) if os.path.exists(tp) else {}
    ready = []
    have = [c for c in CHAPTERS if os.path.exists(os.path.join(HERE, "src", f"ch{c[0]:02d}.html"))]
    for k, (num, pi, t_en, t_hi, s_en, s_hi) in enumerate(have):
        ready.append(num)
        frag = open(os.path.join(HERE, "src", f"ch{num:02d}.html"), encoding="utf-8").read()
        frag = re.sub(r"<!--EX:(ch\d\d/[\w-]+)-->", lambda m: example(m.group(1)), frag)
        body, script = frag.split("<script>", 1)
        used = sorted(set(re.findall(r'B\.trace\(\s*"[^"]+",\s*"(ch\d\d/[\w-]+)"', script)))
        missing = [u for u in used if u not in traces]
        assert not missing, f"ch{num:02d}: traces not recorded yet: {missing} (run make_examples.py)"
        data = "".join(f"window.TRACES[{json.dumps(u)}] = {json.dumps(traces[u], ensure_ascii=False)};\n" for u in used)
        script = ("<script>\nwindow.TRACES = window.TRACES || {};\n" + data + script.replace("</script>", "if (window.Book && Book.pyex) Book.pyex();\n</script>", 1))
        prev_ = have[k - 1] if k else None
        next_ = have[k + 1] if k + 1 < len(have) else None
        pager = '<nav class="pager">'
        pager += (f'<a href="ch{prev_[0]:02d}.html">Ch {prev_[0]}</a>' if prev_ else '<a href="index.html"><span class="l-en">Contents</span><span class="l-hi">Vishay-suchi</span></a>')
        pager += (f'<a href="ch{next_[0]:02d}.html"><span class="l-en">Ch {next_[0]} · {esc(next_[2])}</span><span class="l-hi">Ch {next_[0]} · {esc(next_[3])}</span></a>'
                  if next_ else '<a href="index.html"><span class="l-en">Back to contents</span><span class="l-hi">Vishay-suchi par wapas</span></a>')
        pager += "</nav>\n"
        i = body.rfind("</article>")
        body = body[:i] + pager + body[i:]
        part = PARTS[pi]
        page = (HEAD.format(title=f"Ch {num} · {t_en}", part=part[0], nn=f"{num:02d}")
                + OPENER.format(nn=f"{num:02d}", part_en=esc(part[1]), part_hi=esc(part[2]), t_en=esc(t_en), t_hi=esc(t_hi))
                + body + "</div>\n<script src=\"book.js\"></script>\n<script src=\"python.js\"></script>\n" + script + "\n</body>\n</html>\n")
        open(os.path.join(HERE, f"ch{num:02d}.html"), "w", encoding="utf-8").write(page)

    out = [INDEX_TOP.replace("{count}", str(len(CHAPTERS)))]
    for pi, (pn, p_en, p_hi) in enumerate(PARTS):
        out.append(f'<section class="part"><h2><span class="pn">{pn}</span><span class="l-en">{esc(p_en)}</span><span class="l-hi">{esc(p_hi)}</span></h2><ol class="chapters">')
        for num, cpi, t_en, t_hi, s_en, s_hi in CHAPTERS:
            if cpi != pi:
                continue
            inner = (f'<span class="l-en">{esc(t_en)}</span><span class="l-hi">{esc(t_hi)}</span>'
                     f'<span><span class="l-en">{esc(s_en)}</span><span class="l-hi">{esc(s_hi)}</span></span>')
            if num in ready:
                out.append(f'<li><span class="cn">{num:02d}</span><a class="ct" href="ch{num:02d}.html">{inner}</a>'
                           f'<span class="st ready"><span class="l-en">Ready</span><span class="l-hi">Taiyaar</span></span></li>')
            else:
                out.append(f'<li><span class="cn">{num:02d}</span><span class="ct">{inner}</span>'
                           f'<span class="st planned"><span class="l-en">Planned</span><span class="l-hi">Aane wala</span></span></li>')
        out.append("</ol></section>")
    out.append("</div>\n</div>\n<script src=\"book.js\"></script>\n")
    open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write("\n".join(out))
    print(f"built {len(ready)} chapters: {ready}")


INDEX_TOP = """<title>Python, from Zero to AI</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&family=JetBrains+Mono:wght@400;500;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap">
<script>(function(){var r=document.documentElement,t=null;try{t=localStorage.getItem("harness-book-theme")}catch(e){}r.setAttribute("data-theme",t||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"))})()</script>
<link rel="stylesheet" href="book.css">
<style>
  .cover-grid { display: grid; grid-template-columns: 1fr 11rem; gap: 2rem; align-items: center; }
  .cover-grid svg { width: 11rem; height: auto; }
  @media (max-width: 640px) { .cover-grid { grid-template-columns: 1fr; } .cover-grid svg { width: 7rem; } }
</style>
<div class="page wide">
<div class="topbar">
  <div class="crumbs"><span><span class="l-en">Book 3 · A storybook course</span><span class="l-hi">Book 3 · Kahani wala course</span></span></div>
  <div class="langtog" role="group" aria-label="Language"><button type="button" data-setlang="en" aria-pressed="true">English</button><button type="button" data-setlang="hi" aria-pressed="false">Hinglish</button></div>
</div>
<header class="cover">
  <div class="cover-grid">
    <div>
      <div class="eyebrow"><span class="l-en">With Haron as your mentor · {count} chapters · zero to AI</span><span class="l-hi">Haron aapka mentor · {count} chapters · shunya se AI tak</span></div>
      <h1><span class="l-en">Python, from Zero to AI</span><span class="l-hi">Python, Shunya se AI tak</span></h1>
      <p class="lede l-en">Learn Python from the very first line, in the simplest words, with a picture and a story for every idea. Watch your code run line by line, edit every example and run it right on this page, and see at each step how the same idea is used to build AI apps: prompts, tools, agents, embeddings, RAG.</p>
      <p class="lede l-hi">Python bilkul pehli line se seekho, sabse aasaan shabdon mein, har idea ke liye picture aur kahani ke saath. Apna code line-dar-line chalte dekho, har example badal kar isi page par chalao, aur har kadam par dekho ki wahi idea AI apps banaane mein kaise kaam aata hai: prompts, tools, agents, embeddings, RAG.</p>
    </div>
    <svg viewBox="0 0 120 140" role="img" aria-label="Haron the robot"><use href="#tokku"/></svg>
  </div>
  <div class="legend">
    <span class="lb"><span class="l-en">Common mistake</span><span class="l-hi">Aam galti</span></span>
    <span class="lh"><span class="l-en">Connect to AI</span><span class="l-hi">AI se jodo</span></span>
    <span class="le"><span class="l-en">In the real world</span><span class="l-hi">Asli duniya mein</span></span>
  </div>
</header>
<div class="parts">
"""

if __name__ == "__main__":
    build()
