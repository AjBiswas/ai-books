TEMPLATE = """You are a support assistant for {shop}.
Answer in {language}, in at most {limit} words.
Customer: {question}"""

prompt = TEMPLATE.format(shop="Acme", language="Hinglish", limit=40,
                         question="Mera order kab aayega?")
print(prompt)
print("---")
answer = "  I don't know.  "
if "don't know" in answer.lower():
    print("The model admitted it doesn't know: send the question to a human.")
