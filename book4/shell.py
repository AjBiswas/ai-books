"""Writes one HTML shell per lab chapter. Run after adding a ch-*.js file."""
import glob, pathlib
here = pathlib.Path(__file__).parent
for js in sorted(here.glob("ch-*.js")):
    js.with_suffix(".html").write_text(f"""<!doctype html>
<html lang="hi-Latn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{js.stem[3:].replace('-', ' ').title()}: Organic Chemistry Lab</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&family=Source+Serif+4:wght@400;600&display=swap">
<link rel="stylesheet" href="lab.css">
<script src="lang.js"></script>
<script src="progress.js"></script>
</head>
<body>
<main></main>
<script src="core.js"></script>
<script src="draw.js"></script>
<script src="{js.name}"></script>
<script src="en-lab.js"></script>
<script src="lab.js"></script>
</body>
</html>
""", encoding="utf-8", newline="\n")
    print(js.with_suffix(".html").name)
