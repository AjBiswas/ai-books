def greet(name, language="en"):
    """Return a greeting in English or Hinglish."""
    if language == "hi":
        return f"Namaste {name}, kaise ho?"
    return f"Hello {name}, how are you?"

print(greet("Asha"))
print(greet("Ravi", language="hi"))
print(greet(language="hi", name="Meera"))    # keyword arguments can go in any order
help(greet)
