# book: trace
def to_number(text):
    try:
        return int(text)
    except ValueError:
        return None

a = to_number("42")
b = to_number("forty")
print(a, b)
