from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.database import get_db
from database.models import Complaint

from utils.security import verify_token

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"],
)


# --------------------------------------------------
# Dashboard Stats
# --------------------------------------------------
@router.get("/stats")
def get_dashboard_stats(
    user=Depends(verify_token),
    db: Session = Depends(get_db),
):

    complaints = db.query(Complaint).all()

    total = len(complaints)

    submitted = len(
        [c for c in complaints if c.status == "SUBMITTED"]
    )

    processing = len(
        [
            c
            for c in complaints
            if c.status in [
                "PROCESSING",
                "AI_PROCESSING",
                "DEPARTMENT_ASSIGNED",
            ]
        ]
    )

    resolved = len(
        [
            c
            for c in complaints
            if c.status == "RESOLVED"
        ]
    )

    return {
        "total": total,
        "submitted": submitted,
        "processing": processing,
        "resolved": resolved,
    }


# --------------------------------------------------
# Dashboard Analytics
# --------------------------------------------------
@router.get("/analytics")
def get_analytics(
    user=Depends(verify_token),
    db: Session = Depends(get_db),
):

    complaints = db.query(Complaint).all()

    status = {}
    department = {}
    priority = {}

    confidence_sum = 0
    confidence_count = 0

    for c in complaints:

        status[c.status] = status.get(c.status, 0) + 1

        department[c.department or "Unknown"] = (
            department.get(
                c.department or "Unknown",
                0,
            )
            + 1
        )

        priority[c.priority or "Unknown"] = (
            priority.get(
                c.priority or "Unknown",
                0,
            )
            + 1
        )

        if c.confidence is not None:
            confidence_sum += c.confidence
            confidence_count += 1

    average_confidence = (
        confidence_sum / confidence_count
        if confidence_count > 0
        else 0
    )

    return {
        "total": len(complaints),
        "status": status,
        "department": department,
        "priority": priority,
        "averageConfidence": round(
            average_confidence,
            2,
        ),
    }