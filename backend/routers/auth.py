
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import hashlib

router = APIRouter()
users = {}

class User(BaseModel):
    email: str
    password: str

@router.post("/register")
def register(user: User):
    if user.email in users:
        raise HTTPException(status_code=400, detail="User exists")
    users[user.email] = hashlib.sha256(user.password.encode()).hexdigest()
    return {"message": "Registered successfully"}

@router.post("/login")
def login(user: User):
    hashed = hashlib.sha256(user.password.encode()).hexdigest()
    if users.get(user.email) != hashed:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return {"token": "demo-token", "email": user.email}
