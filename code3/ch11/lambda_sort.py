results = [
    {"model": "big", "score": 0.91, "cost": 12.0},
    {"model": "small", "score": 0.84, "cost": 0.8},
    {"model": "medium", "score": 0.90, "cost": 3.1},
]
by_score = sorted(results, key=lambda r: r["score"], reverse=True)
print([r["model"] for r in by_score])
by_value = sorted(results, key=lambda r: r["score"] / r["cost"], reverse=True)   # quality per rupee
print([r["model"] for r in by_value])
double = lambda x: x * 2
print(double(21))
