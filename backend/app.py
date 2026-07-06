from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from database.database import engine
from database.models import Base
from auth.auth import router as auth_router
from routers.complaints import router as complaint_router
from routers.dashboard import router as dashboard_router
from routers.health import router as health_router

# Create database tables
Base.metadata.create_all(bind=engine)

# Create FastAPI app
app = FastAPI(
    title="CivicAI Backend",
    version="1.0.0",
    description="AI Powered Civic Complaint Management Backend"
)
app.mount(
    "/uploads",
    StaticFiles(directory="uploads"),
    name="uploads",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routers
app.include_router(health_router)
app.include_router(complaint_router)
app.include_router(dashboard_router)
app.include_router(auth_router)


@app.get("/")
def root():
    return {
        "message": "Welcome to CivicAI Backend 🚀",
        "status": "Running"
    }