from ai.prompts.priority_prompt import PRIORITY_PROMPT
from ai.utils.llm import ask_json


def get_priority(policy_result: dict):

    prompt = PRIORITY_PROMPT.format(
        issue=policy_result["issue"],
        category=policy_result["category"],
        department=policy_result["department"]
    )

    return ask_json(prompt)