from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import patients
from app.routers import ai


app = FastAPI(title="Vision-X API")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(
    patients.router,
    prefix="/api",
    tags=["Patients"]
)

app.include_router(
    ai.router,
    prefix="/api",
    tags=["AI"]
)

# Health Check
@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "project": "Vision-X"
    }
