from sqlalchemy import Column, Integer, String
from app.database import Base

class Patient(Base):

    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100))
    age = Column(Integer)
    gender = Column(String(10))
    disease = Column(String(100))