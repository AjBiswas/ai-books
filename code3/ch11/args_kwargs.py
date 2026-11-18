def total(*prices):              # any number of positional values -> a tuple
    return sum(prices)

def make_request(model, **options):   # any number of named values -> a dict
    print("model:", model, "options:", options)

print(total(40, 15, 60))
make_request("qwen3:4b", temperature=0.2, max_tokens=300)
settings = {"temperature": 0.7, "stream": True}
make_request("small-model", **settings)      # unpack a dict into named arguments
