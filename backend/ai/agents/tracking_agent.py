import random


def generate_tracking(data: dict):

    priority = data["priority"]
    department = data["department"]

    if priority == "High":
        resolution = "24 Hours"

    elif priority == "Medium":
        resolution = "3 Days"

    else:
        resolution = "7 Days"

    tracking_id = f"CIV-{random.randint(1000,9999)}"

    return {
        "tracking_id": tracking_id,
        "status": "Assigned",
        "assigned_department": department,
        "estimated_resolution": resolution,
        "next_update": "Inspection Scheduled"
    }