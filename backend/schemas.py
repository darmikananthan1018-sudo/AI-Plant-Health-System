from pydantic import BaseModel, Field
from typing import Optional, List


class PlantCreate(BaseModel):
    plant_name: str = Field(min_length=1, max_length=100)
    plant_type: str = Field(min_length=1, max_length=100)
    location: Optional[str] = Field(default=None, max_length=200)


class PlantAnalysisRequest(BaseModel):
    plant_id: int
    plant_name: str = Field(min_length=1, max_length=100)
    plant_type: str = Field(min_length=1, max_length=100)
    location: Optional[str] = Field(default=None, max_length=200)
    symptoms: str = Field(min_length=10, max_length=2000)


class PlantAIResult(BaseModel):
    possible_issue: str
    explanation: str
    care_suggestions: List[str]
    expert_advice_needed: bool


class PlantAnalysisResponse(BaseModel):
    ai_result: Optional[PlantAIResult] = None