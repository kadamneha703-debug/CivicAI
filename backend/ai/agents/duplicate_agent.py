from ai.utils.embeddings import similarity

from database.database import SessionLocal
from database.models import Complaint


def check_duplicate(planning_result: dict):

    db = SessionLocal()

    complaints = db.query(Complaint).all()

    new_text = (
        planning_result["title"]
        + " "
        + planning_result["description"]
    )

    best_score = -1

    best_match = None

    for complaint in complaints:

        existing_text = (
            f"{complaint.issue or ''} "
            f"{complaint.summary or complaint.description or ''}"
        )

        if existing_text.strip() == "":
            continue

        score = similarity(
            new_text,
            existing_text,
        )

        if score > best_score:

            best_score = score

            best_match = complaint

    db.close()

    return {

        "duplicate": best_score >= 0.80,

        "similarity": round(best_score, 2)
        if best_score != -1
        else 0,

        "matched_complaint":
            best_match.complaintId
            if best_match
            else None,

    }