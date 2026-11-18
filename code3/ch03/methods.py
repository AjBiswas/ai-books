reply = "   Yes, the store opens at 10 AM.   "
clean = reply.strip()                    # remove spaces at both ends
print(repr(clean))
print(clean.upper())
print(clean.lower())
print(clean.replace("10 AM", "11 AM"))
print(clean.startswith("Yes"))
words = clean.split()                    # cut into a list of words
print(words)
print("-".join(words))                   # glue a list back together
print("store" in clean, "closed" in clean)
