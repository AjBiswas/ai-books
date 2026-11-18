prices = [40, 60, 50, 15, 120]
with_gst = [round(p * 1.18) for p in prices]
cheap = [p for p in prices if p < 50]
print(with_gst)
print(cheap)
menu = ["chai", "coffee", "lassi"]
lengths = {item: len(item) for item in menu}      # dict comprehension
print(lengths)
first_letters = {item[0] for item in menu}        # set comprehension
print(first_letters)
words = ["  Yes ", "NO", " maybe  "]
print([w.strip().lower() for w in words])
