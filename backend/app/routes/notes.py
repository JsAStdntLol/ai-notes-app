from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..schemas import NoteCreate
from ..services import notes_service


router = APIRouter(prefix="/api/notes", tags=["Notes"])


@router.get("")
def list_notes(db: Session = Depends(get_db)):
    return notes_service.get_all_notes(db)


@router.post("", status_code=201)
def create_note(
    data: NoteCreate,
    db: Session = Depends(get_db)
):
    return notes_service.create_note(
        db,
        data.title,
        data.content
    )


@router.get("/{note_id}")
def get_note(
    note_id: int,
    db: Session = Depends(get_db)
):
    return notes_service.get_note_or_404(note_id, db)


@router.put("/{note_id}")
def update_note(
    note_id: int,
    data: NoteCreate,
    db: Session = Depends(get_db)
):
    return notes_service.update_note(
        db,
        note_id,
        data.title,
        data.content
    )


@router.delete("/{note_id}")
def delete_note(
    note_id: int,
    db: Session = Depends(get_db)
):
    return notes_service.delete_note(db, note_id)