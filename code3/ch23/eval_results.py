import pandas as pd

results = pd.DataFrame({
    "question": ["leave days", "wfh days", "dress code", "gym", "carry forward", "laptop", "leave days", "dress code"],
    "model":    ["small", "small", "small", "small", "big", "big", "big", "big"],
    "language": ["en", "hi", "en", "hi", "en", "hi", "hi", "en"],
    "correct":  [True, True, False, True, True, True, True, True],
    "ms":       [420, 390, 510, 450, 1900, 2100, 1750, 2050],
})
print(results.head(3))
print()
print(results.groupby("model")[["correct", "ms"]].mean())
print()
print(results[results["correct"] == False])
