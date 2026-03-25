from fastapi import APIRouter
from app.schemas.bill_schema import BillCreate

router = APIRouter()

bills = []

@router.post("/bills")
def create_bill(bill: BillCreate):
    bills.append(bill)
    return {"message": "Bill created", "data": bill}

@router.get("/bills")
def get_bills():
    return bills