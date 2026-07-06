from fastapi import APIRouter
from sqlalchemy.orm import Session

from database.database import SessionLocal
from database.models import Complaint

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/stats")
def dashboard_stats():

    db: Session = SessionLocal()

    total = db.query(Complaint).count()

    submitted = (
        db.query(Complaint)
        .filter(Complaint.status == "SUBMITTED")
        .count()
    )

    processing = (
        db.query(Complaint)
        .filter(Complaint.status == "AI_PROCESSING")
        .count()
    )

    resolved = (
        db.query(Complaint)
        .filter(Complaint.status == "RESOLVED")
        .count()
    )

    return {
        "total": total,
        "submitted": submitted,
        "processing": processing,
        "resolved": resolved,
    }