from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from models.plant import Plant


router = APIRouter(
    prefix="/plants",
    tags=["Plants"]
)


@router.post("/")
def create_plant(
    person_id: int,
    plant_name: str,
    plant_type: str,
    location: str = None,
    db: Session = Depends(get_db)
):
    plant = Plant(
        person_id=person_id,
        plant_name=plant_name,
        plant_type=plant_type,
        location=location
    )

    db.add(plant)
    db.commit()
    db.refresh(plant)

    return plant


@router.get("/")
def get_plants(
    db: Session = Depends(get_db)
):
    plants = db.query(Plant).all()

    return plants


@router.get("/{plant_id}")
def get_plant(
    plant_id: int,
    db: Session = Depends(get_db)
):
    plant = db.query(Plant).filter(
        Plant.id == plant_id
    ).first()

    if not plant:
        return {
            "message": "Plant not found"
        }

    return plant


@router.delete("/{plant_id}")
def delete_plant(
    plant_id: int,
    db: Session = Depends(get_db)
):
    plant = db.query(Plant).filter(
        Plant.id == plant_id
    ).first()

    if not plant:
        return {
            "message": "Plant not found"
        }

    db.delete(plant)
    db.commit()

    return {
        "message": "Plant deleted successfully"
    }