scores = [72, 95, 64, 88, 95]
print(sorted(scores))                 # a new sorted list
print(sorted(scores, reverse=True))
print(max(scores), min(scores), sum(scores))
print(sum(scores) / len(scores))      # average
print(scores.count(95), scores.index(88))
print(scores[1:3], scores[-2:])       # slicing works like strings
print(95 in scores)
scores.sort()                         # sorts the list itself
print(scores)
