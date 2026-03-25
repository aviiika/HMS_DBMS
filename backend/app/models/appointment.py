from sqlalchemy import Column, Integer, String
from app.database import Base

class Appointment(Base):

    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True, index=True)
    patient_name = Column(String(100))
    doctor_name = Column(String(100))
    date = Column(String(50))