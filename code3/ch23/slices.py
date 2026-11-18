import pandas as pd

df = pd.DataFrame({
    "model":    ["small"] * 6 + ["big"] * 6,
    "language": ["en", "en", "en", "hi", "hi", "hi"] * 2,
    "correct":  [1, 1, 1, 0, 1, 0,   1, 1, 1, 1, 1, 0],
    "cost_inr": [0.02] * 6 + [0.40] * 6,
})
table = df.pivot_table(index="model", columns="language", values="correct", aggfunc="mean")
print(table.round(2))
summary = df.groupby("model").agg(accuracy=("correct", "mean"), cost=("cost_inr", "sum"))
summary["accuracy_per_rupee"] = summary["accuracy"] / summary["cost"]
print(summary.round(2))
