# Read and Learn

Three illustrated, animated storybooks about building with AI, in **English and Hinglish** (toggle on every page), with Haron the robot as your guide.

**Read online:** https://ajbiswas.github.io/ai-books/

| Book | What it covers |
|---|---|
| **Book 1 · Becoming an AI Engineer** (47 chapters, start here) | A to Z for new AI engineers: prompting, context engineering, RAG, MCP, skills, agents, local models, fine-tuning, evals, security, cost, production, career; research frontier (RLM, NCM), a 119-term dictionary; under the hood (neural nets, transformers, a tiny GPT you train yourself); deep dives (AI-assisted engineering, long-running agents, text-to-SQL, deployment, DSPy, agent identity, watermarks) |
| **Book 2 · Building the Harness** (18 chapters) | How LLMs work inside, AI behaviour patterns, building an agent harness, and running an enterprise AI platform with its own rules and token budgets |
| **Book 3 · Python, from Zero to AI** (26 chapters) | Python from the very first line to building a chatbot, RAG and an agent, every idea tied to AI. Step-through animations of real runs, and every example editable and runnable in the browser (Pyodide) |

## Organic Chemistry Lab

[Organic Chemistry Lab](https://ajbiswas.github.io/ai-books/#b5-index): Book 5 of the single-file edition. The organic units of NCERT Class 11 and 12 for JEE and NEET aspirants, with 36 spoken, animated topics, notes, mechanisms and a virtual mixing lab, in English and Hinglish. Source in `book4/`. After editing: `python book4/build.py` (checks and writes `book4/site-*`), then `python package_single_html.py` (writes `AI-Books.html`, `index.html` and `fonts/`). Reference pages: named reactions, reagent chart, NCERT exercises and previous year practice (`#b5-named`, `#b5-reagents`, `#b5-ncert-12-7`, `#b5-practice`).

## DSA course

[DSA, the Playful Way](https://ajbiswas.github.io/ai-books/#b4-index): 61 animated Data Structures and Algorithms chapters in English and Hinglish, written for beginners, inside the single-file edition. Hinglish lessons live in `dsa/l*.js`, English in `dsa/en.js`, practice and extra quiz questions in `dsa/more.js`. After editing: `node dsa/test.js`, `node dsa/build.js` (writes `dsa/pages/`), then `python package_single_html.py`.

## Offline

`AI-Books.html` is a single self-contained file (both books, all animations, fonts embedded) with topic search, a light/dark switch, chapter quizzes and reading progress (saved in your browser). Download it and open it in any browser, including on a phone, with no internet.

## Layout

| Path | Contents |
|---|---|
| `AI-Books.html` | The single-file edition, fonts inside, for download |
| `index.html`, `fonts/` | The same page for the website, with fonts as separate files so phones load less |
| `book2/` | Book 1 (AI Engineer) as separate pages; `src/` holds chapter sources, `build.py` rebuilds them |
| `book/` | Book 2 (Harness) as separate pages |
| `code/` | Book 2 labs: a provider-agnostic Python harness (`code/harness/`) with tests (`python -m pytest -q`) |
| `code2/` | Book 1 labs, run against a local Ollama model (`qwen3:4b`, `all-minilm`); outputs in `*.out.txt` |
| `book3/` | Book 3 (Python): `src/` chapter sources, `build.py`, `make_examples.py` (runs examples, records traces), `python.js`/`python.css` (tracer + in-browser runner) |
| `code3/` | Book 3 examples; `*.out.txt` are their real outputs |
| `dsa/` | The DSA book: lessons, animation engine, `build.js`; built pages in `dsa/pages/` |
| `package_single_html.py` | Rebuilds `AI-Books.html` from `book/` and `book2/`, inlining `search.*`, `progress.*` and `quiz.js` |
| `book2/make_dictionary.py` | Generates the dictionary chapter (`book2/src/ch36.html`) from its term lists |
| `package_offline.py` | Builds `dist/` and the zip: `index.html` is the single-file edition, `book1/` and `book2/` the separate pages |

## Rebuild

```bash
python book2/build.py            # after editing book2/src/*.html
python book3/make_examples.py    # after editing code3/ examples (records outputs and traces)
python book3/build.py            # after editing book3/src/*.html
python book2/make_dictionary.py   # only after editing the dictionary terms
python package_single_html.py    # refresh AI-Books.html
python package_offline.py        # refresh dist/ and the zip
```
