from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from utils.ai_client import generate_content

router = APIRouter(prefix="/generate", tags=["Generate"])


class GenRequest(BaseModel):
    text: str
    mode: str  # "notes", "quiz", "flashcards", "chat", "solve"


@router.post("/")
async def generate_text(req: GenRequest):
    try:
        if not req.text or not req.text.strip():
            raise HTTPException(status_code=400, detail="Text cannot be empty")
        
        result = generate_content(req.text, req.mode)
        return {"result": result}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
