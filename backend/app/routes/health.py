import httpx

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text

from ..database import get_db
from ..ai import OLLAMA_URL, OLLAMA_MODEL


router = APIRouter(tags=["Health"])


@router.get("/api/health")
async def health(db: Session = Depends(get_db)):
    database_ok = False
    ai_ok = False

    try:
        db.execute(text("SELECT 1"))
        database_ok = True
    except Exception:
        pass

    try:
        async with httpx.AsyncClient(timeout=5) as client:
            response = await client.get(
                f"{OLLAMA_URL}/api/tags"
            )

            response.raise_for_status()

            models = response.json().get("models", [])

            ai_ok = any(
                model.get("name") == OLLAMA_MODEL
                for model in models
            )

    except (httpx.HTTPError, ValueError):
        pass

    return {
        "database": "connected" if database_ok else "unavailable",
        "ai": "available" if ai_ok else "unavailable"
    }