from ai.prompts.planning_prompt import PLANNING_PROMPT
from ai.utils.llm import ask_json

def plan_complaint(data: dict):

    prompt = PLANNING_PROMPT.format(
        issue=data["issue"],
        category=data["category"],
        department=data["department"],
        priority=data["priority"],
        text=data["text"]
    )

    return ask_json(prompt)