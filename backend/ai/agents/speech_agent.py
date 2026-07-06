import json
import pathlib

from ai.prompts.speech_prompt import SPEECH_PROMPT
from ai.utils.gemini import model

def analyze_audio(audio_path: str):

    audio_file = pathlib.Path(audio_path)

    response = model.generate_content(
        [
            SPEECH_PROMPT,
            {
                "mime_type": "audio/webm",
                "data": audio_file.read_bytes()
            }
        ]
    )

    text = response.text.strip()

    text = text.replace("```json", "")
    text = text.replace("```", "")
    text = text.strip()

    return json.loads(text)