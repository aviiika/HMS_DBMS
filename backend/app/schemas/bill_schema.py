from pydantic import BaseModel

class BillCreate(BaseModel):
    patient_id: int
    amount: int