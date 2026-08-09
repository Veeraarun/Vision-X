from fastapi import APIRouter

from app.models.patient import Patient

router = APIRouter()

patients_db: list[dict] = []


def get_patient_store() -> dict[str, dict]:
    return {str(patient.get("id")): patient for patient in patients_db if isinstance(patient, dict) and "id" in patient}


@router.post("/patients")
def create_patient(patient: Patient):
    patient_data = patient.model_dump() if hasattr(patient, "model_dump") else patient.dict()
    patient_id = patient_data.get("id") or f"patient-{len(patients_db) + 1}"
    patient_data["id"] = patient_id
    patients_db.append(patient_data)
    return {
        "message": "Patient created successfully",
        "patient": patient_data,
    }


@router.get("/patients")
def get_patients():
    return patients_db