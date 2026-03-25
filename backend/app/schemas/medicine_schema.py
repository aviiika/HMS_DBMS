from pydantic import BaseModel

class MedicineCreate(BaseModel):
    name: str
    quantity: int