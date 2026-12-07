"""Pack ALL books into ONE self-contained HTML file that opens offline in any browser,
including phones (no sign-in, no server, no extra files).

Everything is inlined: CSS, JS, fonts (as base64), every chapter. Chapters are stored in
<template> tags and shown one at a time by a tiny hash router (#home, #b1-ch05, #b2-index ...).

Run:  python package_single_html.py      ->  AI-Books.html
"""
import base64
import hashlib
import json
import os
import re
import urllib.request

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "AI-Books.html")
FONTS_URL = ("https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&"
             "family=JetBrains+Mono:wght@400;500;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;"
             "0,8..60,600;1,8..60,400&display=swap")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def inline_fonts():
    """Download the Google Fonts CSS and embed the latin + latin-ext woff2 files as data URIs."""
    try:
        css = fetch(FONTS_URL).decode()
    except Exception as e:  # offline build: fall back to system fonts
        print("fonts not embedded:", e)
        return ""
    blocks = re.findall(r"/\* ([\w-]+) \*/\s*(@font-face\s*{.*?})", css, re.S)
    out = []
    for subset, block in blocks:
        if subset not in ("latin", "latin-ext"):
            continue
        url = re.search(r"url\((https://[^)]+)\)", block).group(1)
        data = base64.b64encode(fetch(url)).decode()
        out.append(block.replace(url, "data:font/woff2;base64," + data))
    print(f"embedded {len(out)} font files")
    return "\n".join(out)


def read(path):
    return open(path, encoding="utf-8").read()


def rewrite_links(html, book):
    # cross-book links first: ../book/ is the Harness book (b1), ../book2/ is the AI Engineer book (b2)
    html = re.sub(r'href="\.\./book2/(ch\d\d)\.html"', lambda m: f'href="#b2-{m.group(1)}"', html)
    html = re.sub(r'href="\.\./book/(ch\d\d)\.html"', lambda m: f'href="#b1-{m.group(1)}"', html)
    html = re.sub(r'href="\.\./book3/(ch\d\d)\.html"', lambda m: f'href="#b3-{m.group(1)}"', html)
    html = re.sub(r'href="(ch\d\d)\.html"', lambda m: f'href="#{book}-{m.group(1)}"', html)
    return html.replace('href="index.html"', f'href="#{book}-index"')


def split_chapter(html):
    """-> (styles, body, script) from a full chapter page."""
    head = html.split("</head>", 1)[0] if "</head>" in html else ""
    styles = "".join(re.findall(r"<style>.*?</style>", head, re.S))
    body = html.split("<body>", 1)[1] if "<body>" in html else html
    body, rest = body.split('<script src="book.js"></script>', 1)
    scripts = re.findall(r"<script>(.*?)</script>", rest, re.S)
    return styles, body.strip(), (scripts[-1] if scripts else "")


def split_index(html):
    """Book index pages are fragments: styles + markup, then <script src="book.js">."""
    styles = "".join(re.findall(r"<style>.*?</style>", html.split('<div class="page', 1)[0], re.S))
    body = '<div class="page' + html.split('<div class="page', 1)[1]
    body = body.split('<script src="book.js"></script>', 1)[0]
    return styles, body.strip(), ""


pages = {}   # id -> (title, html, script)
for folder, key, title in [("book", "b1", "Building the Harness"), ("book2", "b2", "Becoming an AI Engineer"),
                           ("book3", "b3", "Python, from Zero to AI"),
                           ("dsa/pages", "b4", "DSA, the Playful Way")]:
    base = os.path.join(ROOT, folder)
    st, body, _ = split_index(read(os.path.join(base, "index.html")))
    body = body.replace('<div class="crumbs">', '<div class="crumbs"><a href="#home">All books</a>', 1)
    pages[f"{key}-index"] = (title, st + rewrite_links(body, key), "")
    for name in sorted(os.listdir(base)):
        m = re.fullmatch(r"(ch\d\d)\.html", name)
        if not m:
            continue
        full = read(os.path.join(base, name))
        t = re.search(r"<title>(.*?)</title>", full).group(1)
        st, body, script = split_chapter(full)
        pages[f"{key}-{m.group(1)}"] = (t, st + rewrite_links(body, key), script)

# Book 5, Organic Chemistry: pages are made by book4/make_site.js (run that first)
for name, (title, body, mount) in json.loads(read(os.path.join(ROOT, "book4", "site-pages.json"))).items():
    pages[f"b5-{name}"] = (title.replace("&", "&amp;").replace('"', "&quot;"), rewrite_links(body, "b5"), mount)

HOME = """<div class="page wide">
<div class="topbar"><div class="crumbs"><span>Read and Learn</span></div></div>
<header class="cover">
  <div class="eyebrow">Six books · English / Hinglish · animated · works offline</div>
  <h1>Read and Learn</h1>
  <p class="lede">Pick a book. Books 1 to 5 are inside this one file and work without internet; Book 6 opens online.</p>
</header>
<ol class="chapters" style="margin-top:2rem">
  <li><span class="cn">1</span><a class="ct" href="#b2-index">Becoming an AI Engineer<span>47 chapters · from zero to AI engineer, A to Z: prompting, RAG, MCP, agents, local models, production</span></a><span class="st ready">Start here</span></li>
  <li><span class="cn">2</span><a class="ct" href="#b1-index">Building the Harness<span>18 chapters · LLM internals, agent harnesses, enterprise AI platforms</span></a><span class="st ready">Open</span></li>
  <li><span class="cn">3</span><a class="ct" href="#b3-index">Python, from Zero to AI<span>26 chapters · Python from the very first line to building a chatbot, RAG and an agent; run every example in the browser</span></a><span class="st ready">New</span></li>
  <li><span class="cn">4</span><a class="ct" href="#b4-index"><span class="l-en">DSA, the Playful Way</span><span class="l-hi">DSA khel khel mein</span><span>61 chapters, English and Hinglish · data structures and algorithms, from arrays to graphs and dynamic programming</span></a><span class="st ready">New</span></li>
  <li><span class="cn">5</span><a class="ct" href="#b5-index">Organic Chemistry Lab<span>NCERT Class 11-12, JEE and NEET: 72 chapters with animated lessons, notes, mixing labs, NCERT exercises, named reactions, a reagent chart and previous year questions, English and Hinglish</span></a><span class="st ready">New</span></li>
  <li><span class="cn">6</span><a class="ct" href="https://ajbiswas.github.io/ai-books/calculus/">Calculus in Motion<span>Class 11-12 and JEE: 10 chapters, 136 question types with movable graphs, step-by-step solutions and practice, English and Hinglish · needs internet</span></a><span class="st ready">New</span></li>
</ol>
</div>"""
pages["home"] = ("Read and Learn", HOME, "")

css = read(os.path.join(ROOT, "book2", "book.css")) + read(os.path.join(ROOT, "book3", "python.css")) + read(os.path.join(ROOT, "dsa", "dsa.css")) + read(os.path.join(ROOT, "book4", "site.css"))
js = read(os.path.join(ROOT, "book2", "book.js")) + "\n" + read(os.path.join(ROOT, "book3", "python.js"))   # shared runtime + Book 3 tracer/runner
js += "".join("\n" + read(os.path.join(ROOT, "dsa", n + ".js")) for n in
              ("engine", "en", "l1-basics", "l2-sorting", "l3-linear", "l4-trees", "l5-graphs", "l6-dp"))   # Book 4
js += "\n" + read(os.path.join(ROOT, "book4", "site-bundle.js"))   # Book 5
fonts = inline_fonts()

parts = ["""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Read and Learn</title>
<script>(function(){var r=document.documentElement,t=null;try{t=localStorage.getItem("harness-book-theme")}catch(e){}r.setAttribute("data-theme",t||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"))})()</script>
<style>""", fonts, css, """
:root { padding-top: env(safe-area-inset-top, 0px); padding-bottom: env(safe-area-inset-bottom, 0px); }
""", read(os.path.join(ROOT, "search.css")), read(os.path.join(ROOT, "progress.css")), """
</style>
</head>
<body>
<div id="app"></div>
"""]
for pid, (title, html, script) in pages.items():
    parts.append(f'<template id="t-{pid}" data-title="{title}">{html}</template>\n')
    if script.strip():
        parts.append(f'<script type="text/plain" id="s-{pid}">{script}</script>\n')
parts.append("<script>\n" + js + "\n</script>\n")
parts.append("""<script>
(function () {
  var app = document.getElementById("app");
  function route() {
    var hash = (location.hash || "#home").slice(1).split("~");   // #page~n jumps to the nth h2 (search results)
    var id = hash[0], sec = Number(hash[1] || 0);
    var t = document.getElementById("t-" + id);
    if (!t) { id = "home"; t = document.getElementById("t-home"); }
    app.innerHTML = "";
    app.appendChild(t.content.cloneNode(true));
    document.title = t.getAttribute("data-title");
    var lang = window.Book ? window.Book.lang() : "en";
    app.querySelectorAll("[data-setlang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-setlang") === lang));
    });
    var s = document.getElementById("s-" + id);
    if (s) { try { new Function(s.textContent)(); } catch (e) { console.error(id, e); } }
    var h = sec ? app.querySelectorAll("h2")[sec - 1] : null;
    if (h) h.scrollIntoView(); else window.scrollTo(0, 0);
    if (window.Book && window.Book.decorate) window.Book.decorate();   // slim top bar with the menu button
  }
  window.addEventListener("hashchange", route);
  route();
})();
</script>
<script>
""" + read(os.path.join(ROOT, "search.js")) + """
</script>
<script>
""" + read(os.path.join(ROOT, "quiz.js")) + """
""" + read(os.path.join(ROOT, "book3", "quiz_b3.js")) + read(os.path.join(ROOT, "dsa", "pages", "quiz_b4.js")) + read(os.path.join(ROOT, "book4", "site-quiz.js")) + """
</script>
<script>
""" + read(os.path.join(ROOT, "progress.js")) + """
</script>
</body>
</html>
""")
html = "".join(parts)
open(OUT, "w", encoding="utf-8").write(html)


def web_edition(page):
    """index.html for the website: fonts as separate files, so the browser fetches only what it uses
    and caches them. AI-Books.html keeps them inside, to work as one downloaded file."""
    os.makedirs(os.path.join(ROOT, "fonts"), exist_ok=True)

    def save(m):
        data = base64.b64decode(m.group(1))
        name = hashlib.sha1(data).hexdigest()[:12] + ".woff2"
        with open(os.path.join(ROOT, "fonts", name), "wb") as out:
            out.write(data)
        return "fonts/" + name

    return re.sub(r"data:font/woff2;base64,([A-Za-z0-9+/=]+)", save, page)


if fonts:   # an offline build has no fonts; keep the published index.html as it is
    open(os.path.join(ROOT, "index.html"), "w", encoding="utf-8").write(web_edition(html))
print(f"{OUT}: {len(pages)} pages, {len(html) // 1024} KB")
print(json.dumps(sorted(pages)[:5]) + " ...")
