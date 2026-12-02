from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import Base, engine

from models.person import Person
from models.plant import Plant
from models.plant_check import PlantCheck

from routers.people import router as people_router
from routers.plants import router as plants_router
from routers.plant_analysis import router as plant_analysis_router


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="AI Plant Health Analysis System",
    description="Backend API for AI-powered plant health analysis",
    version="1.0.0"
)


# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://localhost:5176",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(people_router)
app.include_router(plants_router)
app.include_router(plant_analysis_router)


@app.get("/")
def root():
    return {
        "message": "AI Plant Health API is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }