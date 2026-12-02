

import json

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    UploadFile,
    File,
    Form,
)
from sqlalchemy.orm import Session

from database import get_db
from models.plant import Plant
from models.plant_check import PlantCheck
from services.ai_service import analyze_plant


router = APIRouter(
    prefix="/plant-analysis",
    tags=["Plant Analysis"]
)

MAX_IMAGE_SIZE = 5 * 1024 * 1024

ALLOWED_IMAGE_TYPES = {
    "image/jpeg",
    "image/png",
    "image/webp",
}


@router.post("/")
async def plant_analysis(
    plant_id: int = Form(...),
    plant_name: str = Form(...),
    plant_type: str = Form(...),
    location: str = Form(default="Not specified"),
    symptoms: str = Form(...),
    image: UploadFile | None = File(default=None),
    db: Session = Depends(get_db),
):
    try:
        plant = (
            db.query(Plant)
            .filter(Plant.id == plant_id)
            .first()
        )

        if not plant:
            raise HTTPException(
                status_code=404,
                detail="Plant not found. Please select an existing plant."
            )

        if not symptoms.strip():
            raise HTTPException(
                status_code=400,
                detail="Please enter the plant symptoms."
            )

        image_bytes = None
        image_mime_type = None

        if image is not None:
            image_mime_type = image.content_type

            if image_mime_type not in ALLOWED_IMAGE_TYPES:
                raise HTTPException(
                    status_code=400,
                    detail="Upload a JPG, PNG, or WEBP image."
                )

            image_bytes = await image.read()

            if not image_bytes:
                raise HTTPException(
                    status_code=400,
                    detail="The uploaded image is empty."
                )

            if len(image_bytes) > MAX_IMAGE_SIZE:
                raise HTTPException(
                    status_code=413,
                    detail="Image size must not exceed 5 MB."
                )

        result = analyze_plant(
            plant_name=plant_name,
            plant_type=plant_type,
            location=location,
            symptoms=symptoms,
            image_bytes=image_bytes,
            image_mime_type=image_mime_type,
        )

        result_json = json.dumps(
            result,
            ensure_ascii=False
        )

        plant_check = PlantCheck(
            plant_id=plant_id,
            symptoms=symptoms,
            ai_response=result_json,
        )

        db.add(plant_check)
        db.commit()
        db.refresh(plant_check)

        return {
            "id": plant_check.id,
            "plant_id": plant_id,
            "plant_name": plant_name,
            "plant_type": plant_type,
            "location": location,
            "symptoms": symptoms,
            "ai_response": result,
            "ai_result": result,
        }

    except HTTPException:
        db.rollback()
        raise

    except Exception as e:
        db.rollback()
        print("PLANT ANALYSIS ERROR:", repr(e))

        raise HTTPException(
            status_code=500,
            detail="Plant analysis failed. Please try again."
        )

    finally:
        if image is not None:
            await image.close()


@router.get("/{plant_id}")
def get_plant_checks(
    plant_id: int,
    db: Session = Depends(get_db),
):
    plant = (
        db.query(Plant)
        .filter(Plant.id == plant_id)
        .first()
    )

    if not plant:
        raise HTTPException(
            status_code=404,
            detail="Plant not found."
        )

    checks = (
        db.query(PlantCheck)
        .filter(PlantCheck.plant_id == plant_id)
        .order_by(PlantCheck.id.desc())
        .all()
    )

    return checks
