"""Builds the reading pages (read-*.html) from theory/*.html. Fails if an NCERT section is missing."""
import pathlib, re, sys
here = pathlib.Path(__file__).parent
# top-level NCERT sections every unit must cover (organic units only)
REQUIRED = {"u8": (8, 10), "u9": (9, 6), "u6": (6, 8), "u7": (7, 6), "u8c": (8, 10), "u9a": (9, 10), "u10": (10, 6)}
for src in sorted((here / "theory").glob("u*.html")):
    text = src.read_text(encoding="utf-8")
    meta = dict(p.strip().split(": ", 1) for p in re.search(r"<!--(.*?)-->", text).group(1).split("|"))
    unit, count = REQUIRED[src.stem]
    have = re.findall(r'data-sec="([\d.]+)"><h2>(.*?)</h2>', text)
    missing = [f"{unit}.{i}" for i in range(1, count + 1) if f"{unit}.{i}" not in dict(have)]
    if missing:
        sys.exit(f"{src.name}: missing sections {missing}")
    def prepare(html):
        html = re.sub(r"<!--.*?-->", "", html, count=1)
        html = re.sub(r'<section data-sec="([\d.]+)">', lambda m: f'<section id="s{m[1].replace(".", "-")}">', html)
        return html.replace("<table>", '<div class="scroll"><table>').replace("</table>", "</table></div>")

    def contents(html):
        return "".join(f'<li><a href="#s{n.replace(".", "-")}">{t}</a></li>' for n, t in re.findall(r'data-sec="([\d.]+)"><h2>(.*?)</h2>', html))

    english = (here / "theory-en" / src.name).read_text(encoding="utf-8")
    en_title = re.search(r"title: (.*?) -->", english)[1]
    en_have = [n for n, _ in re.findall(r'data-sec="([\d.]+)"><h2>(.*?)</h2>', english)]
    if en_have != [n for n, _ in have]:
        sys.exit(f"theory-en/{src.name}: sections {en_have} differ from the Hinglish ones")
    # both languages ship in the page; only the chosen one is put into the document, so ids stay unique
    templates = "".join(f'<template id="body-{lang}"><ol class="toc">{contents(h)}</ol>{prepare(h)}</template>' for lang, h in [("hi", text), ("en", english)])
    both = text + english
    scripts = ""
    if "data-scene" in both or "data-lesson" in both:
        scripts = "".join(f'<script src="{f}.js"></script>' for f in ["core", "draw", "scenes", "en-scenes", "player"])
    if "data-lesson" in both:
        names = ["lessons-" + meta["file"][5:-5], "english", "en-" + meta["file"][5:-5]]
        scripts += "".join(f'<script src="{f}.js"></script>' for f in names) + '<script>if (LANG === "en") applyEnglish();</script><script src="teacher.js"></script>'
    (here / meta["file"]).write_text(f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{en_title}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&family=Source+Serif+4:wght@400;600&display=swap">
<link rel="stylesheet" href="lab.css">
<script src="lang.js"></script>
<script src="progress.js"></script>
</head>
<body class="read">
<main>
<nav><a href="index.html"><span class="l-en">All topics</span><span class="l-hi">Saare chapters</span></a><a href="{meta['lab']}"><span class="l-en">This chapter's lab</span><span class="l-hi">Is chapter ka lab</span></a></nav>
<h1><span class="l-en">{en_title}</span><span class="l-hi">{meta['title']}</span></h1>
<p><small>NCERT {meta['unit']}</small></p>
</main>
{templates}
<script>document.querySelector("main").append(document.getElementById("body-" + LANG).content.cloneNode(true));
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();</script>
{scripts}
</body>
</html>
""", encoding="utf-8", newline="\n")
    print(meta["file"], len(have), "sections")
