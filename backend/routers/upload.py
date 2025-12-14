from fastapi import APIRouter, UploadFile, File
from utils.file_parser import extract_text_from_file

router = APIRouter(prefix="/upload", tags=["Upload"])


@router.post("/")
async def upload_file(file: UploadFile = File(...)):
    text = await extract_text_from_file(file)
    return {"text": text[:1500]}  # limit preview length
