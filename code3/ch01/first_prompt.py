# A prompt is just text. Python is how AI engineers build it.
name = "Asha"
question = "What is the weather in Pune?"
prompt = "You are a helpful assistant. The user " + name + " asks: " + question
print(prompt)
print("Characters in the prompt:", len(prompt))
