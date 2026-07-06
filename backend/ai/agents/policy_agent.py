from ai.prompts.policy_prompt import POLICY_PROMPT
from ai.utils.llm import ask_json

def get_department(complaint: str):

    prompt = POLICY_PROMPT.format(
        complaint=complaint
    )

    return ask_json(prompt)