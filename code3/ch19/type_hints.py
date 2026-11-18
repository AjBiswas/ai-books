def total_cost(tokens: int, price_per_m: float = 0.15) -> float:
    return tokens * price_per_m / 1_000_000

def top_words(text: str, n: int = 3) -> list[str]:
    return sorted(set(text.lower().split()), key=len, reverse=True)[:n]

settings: dict[str, float] = {"temperature": 0.2, "top_p": 0.9}
print(total_cost(1200))
print(top_words("Python makes building AI applications pleasant"))
print(total_cost.__annotations__)
