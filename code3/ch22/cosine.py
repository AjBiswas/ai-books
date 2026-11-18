import numpy as np

# Pretend embeddings (real ones have 384+ numbers; these have 4 so you can read them).
emb = {
    "leave policy":    np.array([0.9, 0.1, 0.0, 0.2]),
    "holiday rules":   np.array([0.8, 0.2, 0.1, 0.3]),
    "laptop refresh":  np.array([0.1, 0.9, 0.3, 0.0]),
    "cafeteria menu":  np.array([0.0, 0.1, 0.9, 0.4]),
}

def cosine(a, b):
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))

query = np.array([0.85, 0.15, 0.05, 0.25])      # "how many days off do I get?"
ranked = sorted(emb, key=lambda k: cosine(query, emb[k]), reverse=True)
for k in ranked:
    print(f"{cosine(query, emb[k]):.3f}  {k}")
