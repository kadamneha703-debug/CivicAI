import os
from dotenv import load_dotenv

load_dotenv()


class Settings:

    # AI Models
    GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
    GROQ_MODEL = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")

    # API Keys
    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
    GROQ_API_KEY = os.getenv("GROQ_API_KEY")

    # File Uploads
    UPLOAD_FOLDER = "uploads"
    AUDIO_FOLDER = "audio"

    # Allowed Extensions
    ALLOWED_IMAGE_EXTENSIONS = [
        ".jpg",
        ".jpeg",
        ".png"
    ]

    ALLOWED_AUDIO_EXTENSIONS = [
        ".wav",
        ".mp3",
        ".m4a"
    ]

    # Tracking
    DEFAULT_RESOLUTION_TIME = "24 Hours"

    # Duplicate Detection
    DUPLICATE_THRESHOLD = 0.80


settings = Settings()