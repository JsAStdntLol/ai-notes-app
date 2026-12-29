from ..ai import ask_ai


async def summarize_content(content: str):
    prompt = (
        "Summarize the following note in 1 to 3 sentences. "
        "Return only the summary.\n\n"
        f"{content}"
    )

    return await ask_ai(prompt)


async def suggest_note_title(content: str):
    prompt = (
        "Suggest a short title for this note. "
        "Return only the title.\n\n"
        f"{content}"
    )

    return await ask_ai(prompt)