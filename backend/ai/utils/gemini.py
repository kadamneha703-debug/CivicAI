import os

import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
from ai.config import settings

model = genai.GenerativeModel(settings.GEMINI_MODEL)