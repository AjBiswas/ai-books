def word_count(text):
    return len(text.split())

assert word_count("hello world") == 2
assert word_count("") == 0
assert word_count("  spaced   out  ") == 2
print("all checks passed")
assert word_count("one") == 2, "one word should count as 1, so this check is wrong on purpose"
