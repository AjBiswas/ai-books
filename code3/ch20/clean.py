def clean_answer(text):
    """Tidy a model reply: trim spaces, drop a leading 'Answer:', collapse blank lines."""
    text = text.strip()
    if text.lower().startswith("answer:"):
        text = text[len("answer:"):].strip()
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    return "\n".join(lines)
