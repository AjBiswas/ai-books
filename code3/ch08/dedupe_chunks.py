# RAG systems often fetch the same passage twice; keep only the first of each.
retrieved = ["Leave: 24 days", "Travel: economy", "Leave: 24 days", "Laptops: 3 years", "Travel: economy"]
seen = set()
unique = []
for chunk in retrieved:
    if chunk not in seen:
        seen.add(chunk)
        unique.append(chunk)
print(unique)
