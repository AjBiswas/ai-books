"""Builds en-lab.js (Hinglish string -> English) from en-lab/*.txt.
Each .txt line is "index|English"; the index refers to the string list written by en-lab/strings.js."""
import json, pathlib, subprocess
here = pathlib.Path(__file__).parent
lists = json.loads(subprocess.run(["node", str(here / "en-lab" / "strings.js")], cwd=here, capture_output=True, encoding="utf-8", check=True).stdout)
table = {}
for chapter, strings in lists.items():
    rows = {}
    for line in (here / "en-lab" / f"{chapter}.txt").read_text(encoding="utf-8").splitlines():
        index, text = line.split("|", 1)
        rows[int(index)] = text
    missing = [i for i in range(len(strings)) if i not in rows]
    extra = [i for i in rows if i >= len(strings)]
    assert not missing and not extra, f"{chapter}: missing {missing[:5]} extra {extra[:5]} (strings {len(strings)})"
    for i, original in enumerate(strings):
        table[original] = rows[i]
# strings the word filter did not pick up
table.update({
    "Mukhya product para isomer.": "The para isomer is the major product.", "p-Bromoanisole (mukhya)": "p-Bromoanisole (major)",
    "Mukhya para-methylanisole.": "Mainly para-methylanisole.", "Mukhya para product.": "Mainly the para product.", "Mukhya product alkene.": "The main product is an alkene.",
    "But-2-ene (mukhya, Saytzeff)": "But-2-ene (major, Saytzeff)", "1,4-Dichlorobenzene mukhya.": "Mainly 1,4-dichlorobenzene.", "Para-nitro mukhya.": "Mainly the para-nitro product.",
    "Para product mukhya.": "Mainly the para product.", "Halka acidic medium.": "Mildly acidic medium.", "Halka alkaline medium (pH 9–10), 273–278 K.": "Mildly alkaline medium (pH 9–10), 273–278 K.",
    "Halka acidic medium (pH 4–5), 273–278 K.": "Mildly acidic medium (pH 4–5), 273–278 K.", "2-Chloro-2-methylpropane (mukhya)": "2-Chloro-2-methylpropane (major)",
    "2-Bromo-2-methylpropane (mukhya)": "2-Bromo-2-methylpropane (major)", "1-Bromopropane mukhya.": "Mainly 1-bromopropane.",
})
(here / "en-lab.js").write_text("const EN_LAB = " + json.dumps(table, ensure_ascii=False, separators=(",", ":")) + ";\n"
    "// English for any string the lab data produces; neutral strings pass through unchanged\n"
    "const labText = t => typeof t === \"string\" && LANG === \"en\" ? EN_LAB[t] ?? t : t;\n", encoding="utf-8", newline="\n")
print(len(table), "strings")
