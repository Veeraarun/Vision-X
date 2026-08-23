import json
from datetime import UTC, datetime
from uuid import uuid4

from app.models.schemas import (
    HeartRateReading,
    Patient,
    SessionEvent,
    TherapyBlueprint,
    TherapyBlueprintRequest,
    VREnvironmentStep,
    VoiceCommand,
)
from app.services import gemini

ELEVATED_HR_THRESHOLD = 100
HIGH_HR_THRESHOLD = 120


def _patient_summary(patient) -> str:
    if isinstance(patient, dict):
        return json.dumps(
            {
                "id": patient.get("id"),
                "name": patient.get("name"),
                "age": patient.get("age"),
                "diagnosis": patient.get("diagnosis"),
                "notes": patient.get("notes"),
                "goals": patient.get("goals"),
            },
            indent=2,
        )
    return json.dumps(
        {
            "id": getattr(patient, "id", None),
            "name": getattr(patient, "name", None),
            "age": getattr(patient, "age", None),
            "diagnosis": getattr(patient, "diagnosis", None),
            "notes": getattr(patient, "notes", None),
            "goals": getattr(patient, "goals", None),
        },
        indent=2,
    )


def _format_heart_rate(readings: list[HeartRateReading]) -> str:
    if not readings:
        return "None recorded"
    lines = [f"- {reading.bpm} BPM" for reading in readings]
    return "\n".join(lines)


def _format_voice_commands(commands: list[VoiceCommand]) -> str:
    if not commands:
        return "None recorded"
    return "\n".join(f"- {command.transcript}" for command in commands)


def _format_session_events(events: list[SessionEvent]) -> str:
    if not events:
        return "None recorded"
    return "\n".join(f"- {event.type}: {json.dumps(event.payload)}" for event in events)


def assess_physiological_state(readings: list[HeartRateReading]) -> dict:
    if not readings:
        return {"status": "unknown", "adaptation": None}

    latest = readings[-1].bpm
    if latest >= HIGH_HR_THRESHOLD:
        return {
            "status": "elevated",
            "adaptation": "Reduce VR intensity, switch to grounding scene, notify therapist",
        }
    if latest >= ELEVATED_HR_THRESHOLD:
        return {
            "status": "moderate",
            "adaptation": "Slow pacing and add breathing guidance",
        }
    return {"status": "stable", "adaptation": None}


def evaluate_voice_adaptation(command: VoiceCommand) -> dict | None:
    lowered = command.transcript.lower()
    distress_terms = ("stop", "help", "anxious", "scared", "panic", "too much")
    if any(term in lowered for term in distress_terms):
        return {
            "action": "de-escalate",
            "reason": f"Distress language detected: {command.transcript}",
        }
    return None


async def create_blueprint(
    patient: Patient,
    request: TherapyBlueprintRequest,
) -> TherapyBlueprint:
    payload = await gemini.generate_therapy_blueprint(
        patient_profile=_patient_summary(patient),
        intake_summary=request.intake_summary or "",
        therapist_notes=request.therapist_notes or "",
    )

    return TherapyBlueprint(
        id=str(uuid4()),
        patient_id=patient.id,
        title=payload["title"],
        approach=payload["approach"],
        vr_environment=[VREnvironmentStep(**step) for step in payload["vr_environment"]],
        safety_notes=payload.get("safety_notes", []),
        approved=False,
        created_at=datetime.now(UTC),
    )


async def generate_report(
    *,
    patient,
    blueprint,
    session_duration_minutes: int,
    heart_rate_readings: list,
    voice_commands: list,
    session_events: list,
    therapist_notes: str | None,
) -> dict:
    if isinstance(blueprint, dict):
        blueprint_json = json.dumps(blueprint, indent=2)
    else:
        blueprint_json = blueprint.model_dump_json(indent=2)
    return await gemini.generate_session_report(
        patient_profile=_patient_summary(patient),
        therapy_blueprint=blueprint_json,
        session_duration=session_duration_minutes,
        heart_rate_data=_format_heart_rate(heart_rate_readings),
        voice_commands=_format_voice_commands(voice_commands),
        session_events=_format_session_events(session_events),
        therapist_notes=therapist_notes or "",
    )
