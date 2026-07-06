from ai.agents.policy_agent import get_department
from ai.agents.priority_agent import get_priority
from ai.agents.planning_agent import plan_complaint
from ai.agents.duplicate_agent import check_duplicate
from ai.agents.tracking_agent import generate_tracking

from ai.agents.vision_agent import analyze_image
from ai.agents.speech_agent import analyze_audio


def process_complaint(
    text: str = "",
    image_path: str | None = None,
    audio_path: str | None = None,
):
    """
    Complete AI Pipeline

    Image
        ↓
    Vision Agent

    Audio
        ↓
    Speech Agent

    Merge Text
        ↓
    Policy
        ↓
    Priority
        ↓
    Planning
        ↓
    Duplicate
        ↓
    Tracking
    """

    complaint_text = text.strip()

    # -----------------------------
    # Vision Agent
    # -----------------------------
    if image_path:

        try:

            vision = analyze_image(image_path)

            if vision.get("complaint"):

                complaint_text += (
                    "\n" + vision["complaint"]
                )

        except Exception as e:

            print("Vision Agent Error:", e)

    # -----------------------------
    # Speech Agent
    # -----------------------------
    if audio_path:

        try:

            speech = analyze_audio(audio_path)

            if speech.get("complaint"):

                complaint_text += (
                    "\n" + speech["complaint"]
                )

        except Exception as e:

            print("Speech Agent Error:", e)

    # -----------------------------
    # Policy Agent
    # -----------------------------
    policy_result = get_department(
        complaint_text
    )

    # -----------------------------
    # Priority Agent
    # -----------------------------
    priority_result = get_priority(
        policy_result
    )

    planning_input = {

        **policy_result,

        **priority_result,

        "text": complaint_text,

    }

    # -----------------------------
    # Planning Agent
    # -----------------------------
    planning_result = plan_complaint(
        planning_input
    )

    # -----------------------------
    # Duplicate Agent
    # -----------------------------
    duplicate_result = check_duplicate(
        planning_result
    )

    # -----------------------------
    # Tracking Agent
    # -----------------------------
    tracking_result = generate_tracking({

        **policy_result,

        **priority_result,

    })

    final_result = {

        **policy_result,

        **priority_result,

        **planning_result,

        **duplicate_result,

        **tracking_result,

    }

    return {

        "pipeline": {

            "vision": vision if image_path else None,

            "speech": speech if audio_path else None,

            "policy": policy_result,

            "priority": priority_result,

            "planning": planning_result,

            "duplicate": duplicate_result,

            "tracking": tracking_result,

        },

        "result": final_result,

    }