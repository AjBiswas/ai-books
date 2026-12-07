"""Writes index.html with real experiment counts. Run after changing chapters."""
import json, pathlib, subprocess
here = pathlib.Path(__file__).parent
ORDER = ["hydrocarbons", "haloalkanes", "alcohols", "carbonyl", "amines", "biomolecules"]   # NCERT order
js = ("const fs=require('fs');const r=f=>fs.readFileSync(process.argv[1]+'/'+f,'utf8');"
      "console.log(JSON.stringify(process.argv.slice(2).map(n=>{const C=new Function(r('core.js')+r('ch-'+n+'.js')+';return CHAPTER')();"
      "return [n,C.title,C.ncert,C.intro,Object.keys(C.compounds).length,C.reagents.length]})))")
data = json.loads(subprocess.run(["node", "-e", js, str(here), *ORDER], capture_output=True, encoding="utf-8", check=True).stdout)
import re as _re
_lab = json.loads(_re.search(r"const EN_LAB = (.*);\n", (here / "en-lab.js").read_text(encoding="utf-8"))[1])

def both(text):
    return f'<span class="l-en">{_lab.get(text, text)}</span><span class="l-hi">{text}</span>'

def card(title, unit, intro, read, lab, extra=""):
    return (f'<li><div class="card"><h2>{both(title)}</h2><p>{unit}</p><p>{both(intro)}</p>{extra}'
            f'<p class="row"><a href="{read}" data-note="{read}"><span class="l-en">Read</span><span class="l-hi">Padho</span></a>'
            f'<a href="{lab}"><span class="l-en">Open the lab</span><span class="l-hi">Lab chalao</span></a></p></div></li>')

_lab.update({"Basics aur Mechanisms": "Basics and mechanisms", "Structure, naming, isomerism, mechanisms, purification aur analysis.": "Structure, naming, isomerism, mechanisms, purification and analysis."})
cards = [card("Basics aur Mechanisms", "Class 11, Unit 8", "Structure, naming, isomerism, mechanisms, purification aur analysis.", "read-basics.html", "mechanisms.html")]
cards += [card(t, u, i, f"read-{n}.html", f"ch-{n}.html", f'<p><b>{c * r} <span class="l-en">experiments</span><span class="l-hi">experiments</span></b> ({c} compounds, {r} reagents)</p>') for n, t, u, i, c, r in data]
def bi(en, hi):
    return f'<span class="l-en">{en}</span><span class="l-hi">{hi}</span>'

files = ["lessons-alcohols.js", "lessons-alcohols2.js", "topics-u7.js", "pack.js"] + [f"unit-{u}.js" for u in ["basics", "hydrocarbons", "haloalkanes", "carbonyl", "amines-bio"]]
topic_js = ("const fs=require('fs');const r=f=>fs.readFileSync(process.argv[1]+'/'+f,'utf8');"
            "const T=new Function(['core.js',...process.argv.slice(2)].map(r).join('\\n')+';return TOPICS')();"
            "const E=new Function(['english.js',...process.argv.slice(2).length?[]:[],'en-alcohols.js','en-basics.js','en-hydro-halo.js','en-carbonyl-amine-bio.js'].map(r).join(';')+';return EN_TOPICS')();"
            "console.log(JSON.stringify(Object.entries(T).map(([k,v])=>[k,v.title,v.lessons.length,v.ncert,!!v.lab,E[k][0],v.lessons.join(),v.quiz.length])))")
topics = json.loads(subprocess.run(["node", "-e", topic_js, str(here), *files], capture_output=True, encoding="utf-8", check=True).stdout)
UNITS = [("Class 11, Unit 8", "Basic principles and techniques", "Basic principles aur techniques"), ("Class 11, Unit 9", "Hydrocarbons", "Hydrocarbons"),
         ("Class 12, Unit 6", "Haloalkanes and haloarenes", "Haloalkanes aur Haloarenes"), ("Class 12, Unit 7", "Alcohols, phenols and ethers", "Alcohols, Phenols aur Ethers"),
         ("Class 12, Unit 8", "Aldehydes, ketones and acids", "Aldehydes, Ketones aur Acids"), ("Class 12, Unit 9", "Amines", "Amines"), ("Class 12, Unit 10", "Biomolecules", "Biomolecules")]
topic_html = ""
for unit, en_name, name in UNITS:
    cards_ = "".join(f'<li><div class="card" data-topic="{k}" data-lessons="{keys}" data-quiz="{nq}"><h3>{bi(en, t)}</h3><p class="state"></p><p>{bi(f"{n} lesson{"s" if n > 1 else ""}{", lab" if lab else ""} and exam check", f"{n} lessons{", lab" if lab else ""} aur exam check")}</p>'
                     f'<p class="row"><a href="topic.html?t={k}">{bi("Start", "Shuru karo")}</a></p></div></li>'
                     for k, t, n, u, lab, en, keys, nq in topics if u == unit)
    assert cards_, unit
    topic_html += f'<h2>{bi(en_name, name)} <small>({unit})</small></h2><ul class="cards">{cards_}</ul>'
assert sum(1 for t in topics) == topic_html.count('href="topic.html')

total = sum(d[4] * d[5] for d in data)
(here / "index.html").write_text(f"""<!doctype html>
<html lang="hi-Latn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Organic Chemistry Lab: Class 11-12, JEE aur NEET</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&family=Source+Serif+4:wght@400;600&display=swap">
<link rel="stylesheet" href="lab.css">
<script src="lang.js"></script>
<script src="progress.js"></script>
</head>
<body>
<main>
<p><a href="../index.html">{bi("All books", "Saari books")}</a></p>
<h1>Organic Chemistry Lab</h1>
<p class="notice">{bi("First version: a chemistry teacher has not reviewed it yet. Check anything important against your NCERT textbook.", "Pehla version: abhi kisi chemistry teacher ne check nahi kiya hai. Zaroori baatein NCERT textbook se milayein.")}</p>
<p>{bi(f"The 7 organic units of NCERT Class 11 and 12: learn with animation, then run {total} experiments.", f"NCERT Class 11 aur 12 ke 7 organic units: padho, animation dekho, phir lab mein {total} experiments karo.")}</p>
<p>{bi(f"<b>{len(topics)} topics</b>, each taught line by line.", f"<b>{len(topics)} topics</b>, har ek teacher ke saath.")}</p>
<p class="card"><a href="map.html">{bi("Conversion map: from any compound to any other", "Conversion map: kisi bhi compound se doosra banao")}</a></p>
<p id="overall" class="state"></p>
<p><input id="find" type="search" aria-label="Search topics" placeholder="Search topics: aldol, SN2, vitamins"></p>
{topic_html}
<h2>{bi("Notes and full labs", "Saare units: notes aur lab")}</h2>
<ul class="cards">
{chr(10).join(cards)}
</ul>
<p><small>{bi("A virtual lab for study. Check reactions against the NCERT textbook and your teacher. Do not mix real chemicals at home.", "Yeh padhai ke liye virtual lab hai. Reactions ko NCERT textbook aur apne teacher se milayein. Asli chemicals ghar par na milayein.")}</small></p>
</main>
</body>
</html>
""", encoding="utf-8", newline="\n")
print(total, "experiments")
