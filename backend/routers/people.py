
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from models.person import Person


router = APIRouter(
    prefix="/people",
    tags=["People"]
)


@router.post("/")
def create_person(
    name: str,
    email: str = None,
    db: Session = Depends(get_db)
):
    person = Person(
        name=name,
        email=email
    )

    db.add(person)
    db.commit()
    db.refresh(person)

    return person


@router.get("/")
def get_people(
    db: Session = Depends(get_db)
):
    people = db.query(Person).all()

    return people


@router.delete("/{person_id}")
def delete_person(
    person_id: int,
    db: Session = Depends(get_db)
):
    person = db.query(Person).filter(
        Person.id == person_id
    ).first()

    if not person:
        return {
            "message": "Person not found"
        }

    db.delete(person)
    db.commit()

    return {
        "message": "Person deleted successfully"
    }

