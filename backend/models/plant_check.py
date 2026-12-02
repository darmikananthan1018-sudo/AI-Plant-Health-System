from sqlalchemy import Column, Integer, Text, ForeignKey
from database import Base


class PlantCheck(Base):
    __tablename__ = "plant_checks"

    id = Column(Integer, primary_key=True, index=True)

    plant_id = Column(
        Integer,
        ForeignKey("plants.id"),
        nullable=False
    )

    symptoms = Column(Text, nullable=False)
    ai_response = Column(Text, nullable=True)