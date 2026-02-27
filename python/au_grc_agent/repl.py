"""Interactive REPL for follow-up questions after assessment."""

import json
import os

import anthropic


def start_repl(result: dict, config: dict) -> None:
    client = anthropic.Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))
    model = os.environ.get("CLAUDE_MODEL", "claude-sonnet-4-6")

    system_prompt = f"""You are an expert Australian GRC assessor. You have just completed a {config["framework"]} assessment.
Here is the assessment result:
{json.dumps(result, indent=2)[:12000]}

Answer follow-up questions about findings, evidence requirements, remediation priorities, or ISM/Essential Eight guidance.
If asked "json", return the full assessment JSON."""

    history: list[dict] = []

    print('\nInteractive mode — type your questions (type "exit" to quit, "json" for full output)')
    print("─────────────────────────────────────────────────────\n")

    while True:
        try:
            user_input = input("grc> ").strip()
        except (EOFError, KeyboardInterrupt):
            print("\nExiting interactive mode.")
            break

        if not user_input or user_input.lower() == "exit":
            print("Exiting interactive mode.")
            break

        if user_input.lower() == "json":
            print(json.dumps(result, indent=2))
            continue

        history.append({"role": "user", "content": user_input})

        try:
            response = client.messages.create(
                model=model,
                max_tokens=2048,
                system=system_prompt,
                messages=history,
            )
            reply = "".join(
                block.text for block in response.content if block.type == "text"
            )
            print(f"\nAssistant: {reply}\n")
            history.append({"role": "assistant", "content": reply})
        except Exception as e:
            print(f"Error: {e}")
