# book: trace
def stream_reply(text):
    for word in text.split():
        yield word               # hand back one piece, then pause here

shown = ""
for token in stream_reply("Yes, open till six"):
    shown = shown + token + " "
    print(shown)
