from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import patients
from app.routes import doctors
from app.routes import appointments
from app.routes import medicines
from app.routes import billing

app = FastAPI()

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(patients.router)
app.include_router(doctors.router)
app.include_router(appointments.router)
app.include_router(medicines.router)
app.include_router(billing.router)


@app.get("/")
def home():
    return {"message": "Hospital Management System API Running"}