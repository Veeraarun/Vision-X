from fastapi import APIRouter
from pydantic import BaseModel

from app.services.gemini import GeminiService

router = APIRouter()


class BlueprintRequest(BaseModel):
    patient: dict
    answers: list


@router.post("/ai/blueprint")
def blueprint(data: BlueprintRequest):

    return GeminiService.generate_blueprint(
        data.patient,
        data.answers,
    )