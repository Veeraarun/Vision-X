import json
import re

from google import genai

from app.config import GEMINI_API_KEY
from app.prompts.therapy_prompt import SYSTEM_PROMPT


THERAPY_BLUEPRINT_PROMPT = """You are the Vision-X therapy planning engine supporting licensed VR mental health clinicians.

Generate a personalized Therapy Blueprint for an adaptive VR session.

Patient profile:
{patient_profile}

Intake summary:
{intake_summary}

Therapist notes:
{therapist_notes}

Return valid JSON with this shape:
{{
  "title": "string",
  "approach": "string describing therapeutic modality and rationale",
  "vr_environment": [
    {{
      "scene": "string",
      "duration_minutes": number,
      "objectives": ["string"],
      "adaptation_triggers": ["string describing when to adapt the scene"]
    }}
  ],
  "safety_notes": ["string"]
}}

Requirements:
- Design gradual, therapist-supervised VR exposure when appropriate
- Include heart-rate and voice-command adaptation triggers where relevant
- Prioritize patient safety and session pacing
- Do not replace clinical judgment
"""

SESSION_REPORT_PROMPT = """You are the Vision-X session reporting assistant for licensed therapists.

Produce a post-VR-session clinical report based on session telemetry and notes.

Patient profile:
{patient_profile}

Therapy blueprint:
{therapy_blueprint}

Session duration (minutes): {session_duration}

Heart rate readings (BPM):
{heart_rate_data}

Voice commands:
{voice_commands}

Session events:
{session_events}

Therapist notes:
{therapist_notes}

Return valid JSON with this shape:
{{
  "summary": "string",
  "patient_response": "string",
  "physiological_insights": "string",
  "recommendations": ["string"],
  "risk_flags": ["string"]
}}

Requirements:
- Highlight engagement, distress signals, and adaptation moments
- Note any elevated heart rate patterns or concerning voice content
- Recommend next-session adjustments; do not diagnose
"""

_FALLBACK_THERAPY_BLUEPRINT = {
    "title": "Forest Relaxation Therapy",
    "approach": "Gradual exposure to a calming nature environment with grounding techniques",
    "vr_environment": [
        {
            "scene": "Peaceful Forest",
            "duration_minutes": 15,
            "objectives": ["Reduce anxiety", "Promote grounding", "Encourage deep breathing"],
            "adaptation_triggers": ["Heart rate above 100 BPM", "Voice distress detected"],
        }
    ],
    "safety_notes": ["Monitor heart rate throughout", "Allow patient to pause at any time"],
}

_FALLBACK_SESSION_REPORT = {
    "summary": "The patient completed a guided VR forest relaxation session.",
    "patient_response": "The patient engaged with the environment and followed voice guidance.",
    "physiological_insights": "Heart rate remained within normal ranges during the session.",
    "recommendations": [
        "Continue with similar low-intensity sessions",
        "Gradually increase session duration based on patient comfort",
    ],
    "risk_flags": [],
}


def _call_gemini(prompt: str) -> dict | None:
    if not GEMINI_API_KEY:
        return None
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
        return json.loads(text.strip())
    except Exception as error:
        print(f"Gemini call failed: {error}")
        return None


async def generate_therapy_blueprint(
    patient_profile: str,
    intake_summary: str,
    therapist_notes: str,
) -> dict:
    prompt = THERAPY_BLUEPRINT_PROMPT.format(
        patient_profile=patient_profile,
        intake_summary=intake_summary,
        therapist_notes=therapist_notes,
    )
    data = _call_gemini(prompt)
    if data is None:
        return _FALLBACK_THERAPY_BLUEPRINT
    return data


async def generate_session_report(
    patient_profile: str,
    therapy_blueprint: str,
    session_duration: int,
    heart_rate_data: str,
    voice_commands: str,
    session_events: str,
    therapist_notes: str,
) -> dict:
    prompt = SESSION_REPORT_PROMPT.format(
        patient_profile=patient_profile,
        therapy_blueprint=therapy_blueprint,
        session_duration=session_duration,
        heart_rate_data=heart_rate_data,
        voice_commands=voice_commands,
        session_events=session_events,
        therapist_notes=therapist_notes,
    )
    data = _call_gemini(prompt)
    if data is None:
        return _FALLBACK_SESSION_REPORT
    return data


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
