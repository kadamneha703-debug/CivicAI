import time
import json

from ai.pipeline.pipeline import (
    process_complaint as run_ai_pipeline,
)

from database.database import SessionLocal
from database.models import Complaint


def process_complaint(complaint_id: str):

    db = SessionLocal()

    try:

        complaint = (
            db.query(Complaint)
            .filter(
                Complaint.complaintId == complaint_id
            )
            .first()
        )

        if complaint is None:
            return

        # -----------------------------
        # AI Processing Started
        # -----------------------------

        complaint.status = "AI_PROCESSING"
        db.commit()

        time.sleep(2)

        # -----------------------------
        # Run AI Pipeline
        # -----------------------------

        ai_response = run_ai_pipeline(
            text=complaint.description,
            image_path=complaint.imagePath,
            audio_path=complaint.audioPath,
        )

        result = ai_response["result"]
        pipeline = ai_response["pipeline"]

        complaint.aiAnalysis = json.dumps(
            pipeline,
            indent=4
        )

        # -----------------------------
        # Save AI Output
        # -----------------------------

        complaint.issue = result.get("issue")

        complaint.department = result.get(
            "department"
        )

        complaint.priority = result.get(
            "priority"
        )

        complaint.summary = result.get(
            "description"
        )

        complaint.duplicate = result.get(
            "duplicate"
        )

        # Optional fields

        if result.get("confidence") is not None:

            complaint.confidence = result.get(
                "confidence"
            )

        if result.get("estimated_resolution") is not None:

            complaint.estimatedTime = result.get(
                "estimated_resolution"
            )

        if result.get("assigned_department") is not None:

            complaint.department = result.get(
                "assigned_department"
            )

        complaint.status = "DEPARTMENT_ASSIGNED"

        db.commit()

        print(
            f"AI Processing Completed for {complaint_id}"
        )

    except Exception as e:

        print("AI ERROR")
        print(e)

        if "complaint" in locals() and complaint:

            complaint.status = "FAILED"
            db.commit()

    finally:

        db.close()