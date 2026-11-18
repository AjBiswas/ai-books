import numpy as np

rng = np.random.default_rng(0)
docs = rng.normal(size=(10_000, 384))               # 10,000 documents x 384 numbers each
docs /= np.linalg.norm(docs, axis=1, keepdims=True)  # make every row length 1
query = docs[1234] + rng.normal(scale=0.05, size=384)
query /= np.linalg.norm(query)
scores = docs @ query                               # 10,000 similarities in one line
top = np.argsort(scores)[::-1][:3]
print(docs.shape, scores.shape)
print("best matches:", top.tolist(), np.round(scores[top], 3).tolist())
