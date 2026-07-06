from pydantic import BaseModel
from typing import Optional


class ComplaintUpdate(BaseModel):

    status: str

    issue: Optional[str] = None

    department: Optional[str] = None

    priority: Optional[str] = None

    duplicate: Optional[bool] = None

    confidence: Optional[float] = None

    summary: Optional[str] = None

    assignedEngineer: Optional[str] = None

    estimatedTime: Optional[str] = None
    
    from pydantic import BaseModel


class UpdateComplaintRequest(BaseModel):

    status: str

    assignedEngineer: str

    estimatedTime: str