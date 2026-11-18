tags = ["refund", "late", "refund", "angry", "late", "refund"]
unique = set(tags)
print(unique, len(unique))
seen_a = {"chai", "coffee", "lassi"}
seen_b = {"coffee", "juice"}
print(seen_a & seen_b)     # in both
print(seen_a | seen_b)     # in either
print(seen_a - seen_b)     # only in a
print("chai" in seen_a)
