import json

from ai.utils.groq import ask_groq


def ask_json(prompt: str):

    response = ask_groq(prompt)

    # Remove markdown if present
    response = response.replace("```json", "")
    response = response.replace("```", "")
    response = response.strip()

    try:
        return json.loads(response)

    except Exception as e:
        return {
            "error": str(e),
            "raw_response": response
        }