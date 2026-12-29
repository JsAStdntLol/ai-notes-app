import httpx

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..services.notes_service import get_note_or_404
from ..services.ai_service import suggest_note_title


router = APIRouter(prefix="/api/notes", tags=["AI"])


@router.post("/{note_id}/title")
async def suggest_title(
    note_id: int,
    db: Session = Depends(get_db)
):
    note = get_note_or_404(note_id, db)

    try:
        title = await suggest_note_title(note.content)

    except (httpx.HTTPError, KeyError, ValueError):
        raise HTTPException(
            status_code=503,
            detail="AI is currently unavailable. Please try again."
        )

    return {
        "suggested_title": title.strip()
    }