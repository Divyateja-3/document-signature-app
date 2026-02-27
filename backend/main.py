from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from routers import auth, docs, sign

app = FastAPI(title="Document Signature App")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# 🔥 This enables file download
app.mount("/files", StaticFiles(directory="."), name="files")

app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(docs.router, prefix="/api/docs", tags=["Docs"])
app.include_router(sign.router, prefix="/api/sign", tags=["Sign"])

@app.get("/")
def root():
    return {"message": "API Running"}