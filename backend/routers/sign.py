
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import fitz  # PyMuPDF
import os

router = APIRouter()

class SignRequest(BaseModel):
    doc_id: str
    signer_name: str

@router.post("/finalize")
def sign_doc(data: SignRequest):
    docs = os.listdir("uploads")
    match = [d for d in docs if data.doc_id in d]
    if not match:
        raise HTTPException(status_code=404, detail="Doc not found")
    file_path = os.path.join("uploads", match[0])

    pdf = fitz.open(file_path)
    page = pdf[0]
    page.insert_text((50, 700), f"Signed by: {data.signer_name}", fontsize=14)
    output = f"signed_{match[0]}"
    pdf.save(output)
    pdf.close()
    return {"signed_file": output}
