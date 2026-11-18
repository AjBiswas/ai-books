TOOLS = {}

def tool(description):
    """Register a function as an AI tool, with the description the model will read."""
    def register(fn):
        TOOLS[fn.__name__] = {"fn": fn, "description": description}
        return fn
    return register

@tool("Get today's weather for a city")
def get_weather(city):
    return {"pune": "sunny"}.get(city.lower(), "unknown")

@tool("Add two numbers")
def add(a, b):
    return a + b

for name, t in TOOLS.items():          # this list is what you'd send to the model
    print(f"{name}: {t['description']}")
print(TOOLS["get_weather"]["fn"]("Pune"), TOOLS["add"]["fn"](2, 3))
