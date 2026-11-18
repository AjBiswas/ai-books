for command in ["/help", "/clear", "/model qwen3", "hello"]:
    match command.split():
        case ["/help"]:
            print("Commands: /help, /clear, /model NAME")
        case ["/clear"]:
            print("Conversation cleared")
        case ["/model", name]:
            print("Switching model to", name)
        case _:
            print("Sending to the model:", command)
