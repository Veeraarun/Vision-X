from fastapi import APIRouter
from pydantic import BaseModel

from app.services.gemini import GeminiService

router = APIRouter()

_blueprint_store: dict[str, dict] = {}


def get_blueprint_store() -> dict[str, dict]:
    return _blueprint_store


class BlueprintRequest(BaseModel):
    patient: dict
    answers: list


@router.post("/ai/blueprint")
def blueprint(data: BlueprintRequest):
    result = GeminiService.generate_blueprint(
        data.patient,
        data.answers,
    )
    blueprint_id = str(len(_blueprint_store) + 1)
    _blueprint_store[blueprint_id] = result
    return result