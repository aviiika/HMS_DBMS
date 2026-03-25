from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import Base, engine
from app.models.doctor import Doctor
from app.schemas.doctor_schema import DoctorCreate
from app.dependencies import get_db

router = APIRouter()

Base.metadata.create_all(bind=engine)

@router.post("/doctors")
def add_doctor(doctor: DoctorCreate, db: Session = Depends(get_db)):

    new_doctor = Doctor(
        name=doctor.name,
        specialization=doctor.specialization
    )

    db.add(new_doctor)
    db.commit()
    db.refresh(new_doctor)

    return new_doctor


@router.get("/doctors")
def get_doctors(db: Session = Depends(get_db)):

    doctors = db.query(Doctor).all()

    return doctors