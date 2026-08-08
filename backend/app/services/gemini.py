import json
import re

from google import genai

from app.config import GEMINI_API_KEY
from app.prompts.therapy_prompt import SYSTEM_PROMPT

class GeminiService:

    @staticmethod
    def _fallback_blueprint(patient):
        diagnosis = patient.get("diagnosis", "").lower()
        environment = "Peaceful Forest"

        if "social" in diagnosis:
            environment = "Public Park"
        elif "ptsd" in diagnosis:
            environment = "Quiet Beach"
        elif "anxiety" in diagnosis:
            environment = "Nature Trail"
        elif "stress" in diagnosis:
            environment = "Mountain Lake"

        return {
            "completed": True,
            "ai_source": "Offline AI",
            "therapy": {
                "therapy_type": "Virtual Reality Exposure Therapy",
                "environment": environment,
                "difficulty": 4,
                "weather": "Sunny",
                "music": "Soft Nature Sounds",
                "duration": 15,
                "objects": ["Dog", "Trees", "Bench"],
                "voice_guidance": [
                    "Take a slow deep breath.",
                    "Observe your surroundings calmly.",
                    "Focus on your safe object.",
                    "Continue breathing slowly.",
                    "You are in a safe environment.",
                ],
            },
        }

    @staticmethod
    def generate_blueprint(patient, answers):

        if not GEMINI_API_KEY:
            return GeminiService._fallback_blueprint(patient)

        prompt = f"""
{SYSTEM_PROMPT}

You are an AI Clinical Assistant.

Patient:
{json.dumps(patient, indent=2)}

Therapist Interview:
{json.dumps(answers, indent=2)}

Generate a personalized VR Therapy Blueprint.

Return ONLY JSON.

{{
  "therapy": {{
    "therapy_type": "",
    "environment": "",
    "difficulty": 5,
    "weather": "",
    "music": "",
    "duration": 15,
    "objects": [],
    "voice_guidance": []
  }}
}}
"""

        try:

            client = genai.Client(api_key=GEMINI_API_KEY)
            response = client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt,
            )

            text = response.text.strip()

            text = re.sub(r"^```json\s*", "", text)
            text = re.sub(r"^```\s*", "", text)
            text = re.sub(r"\s*```$", "", text)
            text = text.strip()

            data = json.loads(text)

            if "therapy" in data:
                therapy = data["therapy"]
            else:
                therapy = data

            return {"completed": True, "ai_source": "Gemini AI", "therapy": therapy}

        except Exception as error:
            print(f"Gemini unavailable; using the offline blueprint: {error}")
            return GeminiService._fallback_blueprint(patient)
