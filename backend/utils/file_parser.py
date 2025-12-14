import pdfplumber
from fastapi import UploadFile


async def extract_text_from_file(file: UploadFile):
    if file.filename.endswith(".pdf"):
        with pdfplumber.open(file.file) as pdf:
            text = "\n".join(page.extract_text() or "" for page in pdf.pages)
        return text
    else:
        content = await file.read()
        return content.decode("utf-8", errors="ignore")
