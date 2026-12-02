import os
import time
import json

from dotenv import load_dotenv
from google import genai
from google.genai import types

from schemas import PlantAIResult

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

client = genai.Client(
    api_key=GEMINI_API_KEY
)


def analyze_plant(
    plant_name: str,
    plant_type: str,
    location: str,
    symptoms: str,
    image_bytes: bytes | None = None,
    image_mime_type: str | None = None
):
    prompt = f"""
You are a careful AI plant health assistant.

Analyze the plant using both the written information
and the uploaded image, when an image is provided.

Plant name: {plant_name}
Plant type: {plant_type}
Location: {location}
Reported symptoms: {symptoms}

When an image is provided, inspect:
- Leaf color and yellowing
- Spots and lesions
- Curling and wilting
- Holes and possible pest damage
- Visible fungal-like growth
- Other visible signs of plant stress

Important rules:
- Check whether the image actually shows a plant.
- If it is not a plant image, do not diagnose a plant disease.
- If the image is blurry or unclear, explain the uncertainty.
- If the image does not match the selected plant, mention this.
- A healthy-looking plant must not be given a disease diagnosis
  without evidence.
- Combine the image observations with the reported symptoms.
- Do not claim a guaranteed diagnosis.
- Give practical and safe care suggestions.
- Set expert_advice_needed to true when appropriate.

Return a valid JSON object with exactly these fields:
- possible_issue: string
- explanation: string
- care_suggestions: array of exactly 3 simple strings
- expert_advice_needed: boolean

Return JSON only.
"""

    contents = [prompt]

    if image_bytes is not None:
        if image_mime_type not in (
            "image/jpeg",
            "image/png",
            "image/webp"
        ):
            raise ValueError("Unsupported image type")

        image_part = types.Part.from_bytes(
            data=image_bytes,
            mime_type=image_mime_type
        )

        contents.append(image_part)

    last_error = None

    for attempt in range(3):
        try:
            response = client.models.generate_content(
                model="gemini-flash-lite-latest",
                contents=contents,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json"
                )
            )

            result = json.loads(response.text)

            # Validate the response using the existing Pydantic schema.
            validated_result = PlantAIResult.model_validate(result)

            return validated_result.model_dump()

        except Exception as e:
            last_error = e
            print("Plant analysis error:", repr(e))

        if attempt < 2:
            time.sleep(3)

    raise last_error