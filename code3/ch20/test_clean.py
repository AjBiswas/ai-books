# book: no-run
from clean import clean_answer

def test_trims_spaces():
    assert clean_answer("  yes  ") == "yes"

def test_drops_answer_prefix():
    assert clean_answer("Answer: 24 days") == "24 days"

def test_collapses_blank_lines():
    assert clean_answer("a\n\n\nb") == "a\nb"

def test_keeps_inner_text():
    assert clean_answer("Answer: I don't know") == "I don't know"
