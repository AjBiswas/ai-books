# book: skip
"""Interactive version: run  python chatbot_cli.py  and type. Commands: /clear, /history, /quit"""
from chatbot import ChatBot   # reuse the class above (it runs its demo once on import, then you chat)

bot = ChatBot("You are Haron, a friendly assistant. Keep answers short.")
while True:
    line = input("you  : ").strip()
    if line in ("/quit", "/exit"):
        break
    if line:
        print("haron:", bot.handle(line))
