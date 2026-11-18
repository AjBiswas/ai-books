# book: trace
input_tokens = 1200
output_tokens = 300
price_in = 0.15 / 1_000_000      # dollars per input token
price_out = 0.60 / 1_000_000     # dollars per output token
cost = input_tokens * price_in + output_tokens * price_out
monthly = cost * 50_000          # 50,000 requests a month
print(f"one request: ${cost:.6f}")
print(f"per month:   ${monthly:.2f}")
