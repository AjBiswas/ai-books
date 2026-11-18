def shout(text):
    return text.upper() + "!"

def whisper(text):
    return text.lower() + "..."

def apply(style, text):          # a function that takes a function
    return style(text)

print(apply(shout, "Hello"))
print(apply(whisper, "Hello"))
pipeline = [str.strip, str.lower, shout]
text = "  Mixed Case Input  "
for step in pipeline:
    text = step(text)
print(text)
