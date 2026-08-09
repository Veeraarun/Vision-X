from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import ai, health, patients, reports

app = FastAPI(title="Vision-X API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    patients.router,
    prefix="/api",
    tags=["Patients"],
)

app.include_router(
    ai.router,
    prefix="/api",
    tags=["AI"],
)

app.include_router(
    health.router,
    prefix="/api",
    tags=["Health"],
)

app.include_router(
    reports.router,
    prefix="/api",
    tags=["Reports"],
)
