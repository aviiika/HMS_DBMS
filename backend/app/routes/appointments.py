from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import Base, engine
from app.models.appointment import Appointment
from app.models.doctor import Doctor
from app.dependencies import get_db

router = APIRouter()

Base.metadata.create_all(bind=engine)

# CREATE APPOINTMENT
@router.post("/appointments")
def add_appointment(data: dict, db: Session = Depends(get_db)):

    doctor = db.query(Doctor).filter(
        Doctor.specialization == data["specialization"]
    ).first()

    if not doctor:
        return {"error": "No doctor available"}

    new_appointment = Appointment(
        patient_name=data["patient_name"],
        doctor_name=doctor.name,
        date=data["date"]
    )

    db.add(new_appointment)
    db.commit()
    db.refresh(new_appointment)

    return new_appointment


# GET ALL APPOINTMENTS
@router.get("/appointments")
def get_appointments(db: Session = Depends(get_db)):
    appointments = db.query(Appointment).all()
    return appointments