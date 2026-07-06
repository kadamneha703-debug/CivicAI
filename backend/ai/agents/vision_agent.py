import json
from PIL import Image

from ai.prompts.vision_prompt import VISION_PROMPT
from ai.utils.gemini import model


def analyze_image(image_path: str):

    image = Image.open(image_path)

    response = model.generate_content(
        [
            VISION_PROMPT,
            image
        ]
    )

    text = response.text.strip()

    # Remove markdown if Gemini returns it
    text = text.replace("```json", "")
    text = text.replace("```", "")
    text = text.strip()

    return json.loads(text)