import httpx

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..services.notes_service import get_note_or_404
from ..services.ai_service import summarize_content


router = APIRouter(prefix="/api/notes", tags=["AI"])


@router.post("/{note_id}/summarize")
async def summarize_note(
    note_id: int,
    db: Session = Depends(get_db)
):
    note = get_note_or_404(note_id, db)

    try:
        summary = await summarize_content(note.content)

    except (httpx.HTTPError, KeyError, ValueError):
        raise HTTPException(
            status_code=503,
            detail="AI is currently unavailable. Please try again."
        )

    note.summary = summary
    db.commit()

    return {"summary": summary}