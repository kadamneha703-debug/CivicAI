from pydantic import BaseModel
from typing import Optional


class ComplaintData(BaseModel):
    complaintId: str
    status: str

    issue: Optional[str] = None
    department: Optional[str] = None
    priority: Optional[str] = None
    duplicate: Optional[bool] = None
    confidence: Optional[float] = None
    assignedEngineer: str | None = None
    estimatedTime: str | None = None


class APIResponse(BaseModel):
    success: bool
    message: str
    data: ComplaintData