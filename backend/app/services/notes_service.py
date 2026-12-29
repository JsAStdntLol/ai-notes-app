from fastapi import HTTPException
from sqlalchemy.orm import Session

from ..models import Note


def get_note_or_404(note_id: int, db: Session):
    note = db.get(Note, note_id)

    if not note:
        raise HTTPException(
            status_code=404,
            detail="Note not found"
        )

    return note


def get_all_notes(db: Session):
    return db.query(Note).order_by(
        Note.created_at.desc(),
        Note.id.desc()
    ).all()


def create_note(db: Session, title: str, content: str):
    note = Note(
        title=title,
        content=content
    )

    db.add(note)
    db.commit()
    db.refresh(note)

    return note


def update_note(
    db: Session,
    note_id: int,
    title: str,
    content: str
):
    note = get_note_or_404(note_id, db)

    note.title = title
    note.content = content
    note.summary = None

    db.commit()
    db.refresh(note)

    return note


def delete_note(db: Session, note_id: int):
    note = get_note_or_404(note_id, db)

    db.delete(note)
    db.commit()

    return {"message": "Note deleted successfully"}