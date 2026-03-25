from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import Base, engine
from app.models.patient import Patient
from app.schemas.patient_schema import PatientCreate
from app.dependencies import get_db

router = APIRouter()

Base.metadata.create_all(bind=engine)

@router.post("/patients")
def add_patient(patient: PatientCreate, db: Session = Depends(get_db)):

    new_patient = Patient(
        name=patient.name,
        age=patient.age,
        gender=patient.gender,
        disease=patient.disease
    )

    db.add(new_patient)
    db.commit()
    db.refresh(new_patient)

    return new_patient


@router.get("/patients")
def get_patients(db: Session = Depends(get_db)):

    patients = db.query(Patient).all()

    return patients