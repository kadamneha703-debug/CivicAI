from typing import Optional

from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Form,
    Depends,
    BackgroundTasks,
    Query,
)
from sqlalchemy.orm import Session

from database.database import get_db
from database.models import Complaint

from workers.complaint_worker import process_complaint

from services.complaint_service import (
    create_complaint_service,
    update_complaint_service,
)

from schemas.response import (
    APIResponse,
    ComplaintData,
)

from schemas.update_complaint import (
    UpdateComplaintRequest,
)

router = APIRouter(
    prefix="/complaints",
    tags=["Complaints"],
)


# -----------------------------------------------------
# Create Complaint
# -----------------------------------------------------
@router.post("/", response_model=APIResponse)
async def create_complaint(
    background_tasks: BackgroundTasks,
    image: UploadFile = File(...),
    audio: UploadFile = File(None),
    description: str = Form(...),
    latitude: float = Form(...),
    longitude: float = Form(...),
    db: Session = Depends(get_db),
):

    complaint = create_complaint_service(
        db=db,
        image=image,
        audio=audio,
        description=description,
        latitude=latitude,
        longitude=longitude,
    )

    background_tasks.add_task(
        process_complaint,
        complaint.complaintId,
    )

    return APIResponse(
        success=True,
        message="Complaint submitted successfully.",
        data=ComplaintData(
            complaintId=complaint.complaintId,
            status=complaint.status,
            issue=complaint.issue,
            department=complaint.department,
            priority=complaint.priority,
            duplicate=complaint.duplicate,
            confidence=complaint.confidence,
        ),
    )


# -----------------------------------------------------
# Get Complaint By ID
# -----------------------------------------------------
@router.get("/{complaint_id}")
def get_complaint(
    complaint_id: str,
    db: Session = Depends(get_db),
):

    complaint = (
        db.query(Complaint)
        .filter(Complaint.complaintId == complaint_id)
        .first()
    )

    if complaint is None:
        return {
            "success": False,
            "message": "Complaint not found."
        }

    return {
        "success": True,
        "message": "Complaint fetched successfully.",
        "data": {
            "complaintId": complaint.complaintId,
            "status": complaint.status,
            "description": complaint.description,
            "latitude": complaint.latitude,
            "longitude": complaint.longitude,
            "imagePath": complaint.imagePath,
            "audioPath": complaint.audioPath,
            "issue": complaint.issue,
            "department": complaint.department,
            "priority": complaint.priority,
            "duplicate": complaint.duplicate,
            "confidence": complaint.confidence,
            "summary": complaint.summary,
            "assignedEngineer": complaint.assignedEngineer,
            "estimatedTime": complaint.estimatedTime,
        },
    }


# -----------------------------------------------------
# Get All Complaints
# -----------------------------------------------------
@router.get("/")
def get_all_complaints(
    status: Optional[str] = Query(None),
    department: Optional[str] = Query(None),
    priority: Optional[str] = Query(None),
    db: Session = Depends(get_db),
):

    query = db.query(Complaint)

    if status:
        query = query.filter(Complaint.status == status)

    if department:
        query = query.filter(Complaint.department == department)

    if priority:
        query = query.filter(Complaint.priority == priority)

    complaints = query.all()

    result = []

    for complaint in complaints:
        result.append(
            {
                "complaintId": complaint.complaintId,

    "issue": complaint.issue,

    "department": complaint.department,

    "priority": complaint.priority,

    "status": complaint.status,

    "confidence": complaint.confidence,

    "assignedEngineer": complaint.assignedEngineer,

    "latitude": complaint.latitude,

    "longitude": complaint.longitude,

            }
        )

    return {
        "success": True,
        "count": len(result),
        "data": result,
    }


# -----------------------------------------------------
# Update Complaint
# -----------------------------------------------------
@router.patch("/{complaint_id}")
def update_complaint(
    complaint_id: str,
    body: UpdateComplaintRequest,
    db: Session = Depends(get_db),
):

    complaint = update_complaint_service(
        db=db,
        complaint_id=complaint_id,
        body=body,
    )

    if complaint is None:
        return {
            "success": False,
            "message": "Complaint not found."
        }

    return {
        "success": True,
        "message": "Complaint updated successfully.",
        "data": {
            "complaintId": complaint.complaintId,
            "status": complaint.status,
            "assignedEngineer": complaint.assignedEngineer,
            "estimatedTime": complaint.estimatedTime,
        },
    }