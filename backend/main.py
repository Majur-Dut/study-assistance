from fastapi import FastAPI
from routers import upload, generate
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="AI Study Assistant")

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # change to frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload.router)
app.include_router(generate.router)


@app.get("/")
def home():
    return {"message": "AI Study Assistant API running"}
