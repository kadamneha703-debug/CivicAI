from pydantic import BaseModel
from typing import Optional


class Complaint(BaseModel):

    complaintId: str

    status: str

    description: str

    latitude: float

    longitude: float

    imagePath: str

    audioPath: Optional[str] = None

    issue: Optional[str] = None

    department: Optional[str] = None

    priority: Optional[str] = None

    duplicate: Optional[bool] = None

    confidence: Optional[float] = None

    summary: Optional[str] = None