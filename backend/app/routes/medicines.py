from fastapi import APIRouter
from app.schemas.medicine_schema import MedicineCreate

router = APIRouter()

medicines = []

@router.post("/medicines")
def add_medicine(medicine: MedicineCreate):
    medicines.append(medicine)
    return {"message": "Medicine added", "data": medicine}

@router.get("/medicines")
def get_medicines():
    return medicines