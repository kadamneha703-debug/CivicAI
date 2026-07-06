from groq import Groq

from ai.config import settings


def ask_groq(prompt: str) -> str:
    """
    Send a prompt to the Groq LLM and return the response.
    """

    print("========== GROQ DEBUG ==========")
    print("Model:", settings.GROQ_MODEL)
    print(
        "API Key Loaded:",
        settings.GROQ_API_KEY[:15] + "..."
        if settings.GROQ_API_KEY
        else "NO"
    )
    print("================================")

    if not settings.GROQ_API_KEY:
        raise ValueError("GROQ_API_KEY is not configured")

    client = Groq(
        api_key=settings.GROQ_API_KEY
    )

    response = client.chat.completions.create(
        model=settings.GROQ_MODEL,
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
        temperature=0.2,
    )

    return response.choices[0].message.content