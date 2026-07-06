import uuid

from database.models import Complaint
from services.file_service import (
    save_upload_file,
    IMAGE_FOLDER,
    AUDIO_FOLDER,
)


# ---------------------------------------------------
# Create Complaint
# ---------------------------------------------------
def create_complaint_service(
    db,
    image,
    audio,
    description,
    latitude,
    longitude,
):

    complaint_id = str(uuid.uuid4())[:8]

    image_path = save_upload_file(
        image,
        IMAGE_FOLDER,
        f"{complaint_id}_{image.filename}",
    )

    audio_path = None

    if audio:
        audio_path = save_upload_file(
            audio,
            AUDIO_FOLDER,
            f"{complaint_id}_{audio.filename}",
        )

    complaint = Complaint(
        complaintId=complaint_id,
        status="SUBMITTED",
        description=description,
        latitude=latitude,
        longitude=longitude,
        imagePath=image_path,
        audioPath=audio_path,
    )

    db.add(complaint)

    db.commit()

    db.refresh(complaint)

    return complaint


# ---------------------------------------------------
# Update Complaint
# ---------------------------------------------------
def update_complaint_service(
    db,
    complaint_id,
    update_data,
):

    complaint = (
        db.query(Complaint)
        .filter(
            Complaint.complaintId == complaint_id
        )
        .first()
    )

    if complaint is None:
        return None

    complaint.status = update_data.status
    complaint.issue = update_data.issue
    complaint.department = update_data.department
    complaint.priority = update_data.priority
    complaint.duplicate = update_data.duplicate
    complaint.confidence = update_data.confidence
    complaint.summary = update_data.summary
    complaint.assignedEngineer = update_data.assignedEngineer
    complaint.estimatedTime = update_data.estimatedTime

    db.commit()

    db.refresh(complaint)

    return complaint
from schemas.update_complaint import UpdateComplaintRequest


def update_complaint_service(
    db,
    complaint_id: str,
    body: UpdateComplaintRequest,
):

    complaint = (
        db.query(Complaint)
        .filter(
            Complaint.complaintId == complaint_id
        )
        .first()
    )

    if complaint is None:
        return None

    complaint.status = body.status
    complaint.assignedEngineer = body.assignedEngineer
    complaint.estimatedTime = body.estimatedTime

    db.commit()
    db.refresh(complaint)

    return complaint