class Tool:
    name = "tool"
    description = "does something"

    def run(self, text):
        raise NotImplementedError

    def describe(self):
        return f"{self.name}: {self.description}"

class UpperTool(Tool):
    name = "upper"
    description = "turns text into capitals"

    def run(self, text):
        return text.upper()

class WordCountTool(Tool):
    name = "word_count"
    description = "counts the words in text"

    def run(self, text):
        return len(text.split())

tools = [UpperTool(), WordCountTool()]
for t in tools:
    print(t.describe(), "->", t.run("hello from haron"))
print(isinstance(tools[0], Tool))
