
from sqlalchemy import Column, Integer, String, ForeignKey
from database import Base


class Plant(Base):
    __tablename__ = "plants"

    id = Column(Integer, primary_key=True, index=True)
    person_id = Column(Integer, ForeignKey("people.id"), nullable=False)

    plant_name = Column(String(100), nullable=False)
    plant_type = Column(String(100), nullable=False)
    location = Column(String(150), nullable=True)

