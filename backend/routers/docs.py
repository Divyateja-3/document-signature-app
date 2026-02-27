
from fastapi import APIRouter, UploadFile, File
import os, uuid

router = APIRouter()
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

documents = {}

@router.post("/upload")
async def upload(file: UploadFile = File(...)):
    doc_id = str(uuid.uuid4())
    path = f"{UPLOAD_DIR}/{doc_id}_{file.filename}"
    with open(path, "wb") as f:
        f.write(await file.read())
    documents[doc_id] = path
    return {"doc_id": doc_id, "filename": file.filename}

@router.get("/list")
def list_docs():
    return documents
