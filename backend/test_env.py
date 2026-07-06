import os
from dotenv import load_dotenv

load_dotenv()

print("GROQ =", os.getenv("GROQ_API_KEY"))
print("GEMINI =", os.getenv("GEMINI_API_KEY"))