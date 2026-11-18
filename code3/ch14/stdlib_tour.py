import math
import random
import statistics
from collections import Counter
from datetime import date, timedelta

print(math.sqrt(144), math.pi)
random.seed(7)                               # same seed -> same "random" numbers every run
print(random.choice(["chai", "coffee", "lassi"]), random.randint(1, 6))
print(statistics.mean([3, 4, 5, 10]), statistics.median([3, 4, 5, 10]))
words = "the cat sat on the mat the end".split()
print(Counter(words).most_common(2))
launch = date(2026, 11, 1)
print(launch + timedelta(days=14), (date(2026, 12, 25) - launch).days, "days to go")
