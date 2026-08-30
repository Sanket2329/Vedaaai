from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.api.endpoints import assessment
import os
import google.generativeai as genai
from dotenv import load_dotenv

from app.db.database import Base, engine
from app.db.models import AssessmentDB

# Load environment variables
load_dotenv(dotenv_path="../.env")

app = FastAPI(
    title="VedaAI Assessment Extraction API",
    description="API for processing question papers and handwritten answer sheets",
    version="1.0.0"
)

# Mount uploads directory to serve images
os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Configure GenAI globally and initialize database on startup
@app.on_event("startup")
async def startup_event():
    # Initialize DB Tables
    Base.metadata.create_all(bind=engine)
    
    api_key = os.getenv("GEMINI_API_KEY")
    if api_key:
        genai.configure(api_key=api_key)
    else:
        print("WARNING: GEMINI_API_KEY not set in environment.")

# Configure CORS for frontend access
frontend_url = os.getenv("FRONTEND_URL", "http://localhost:3000")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_url],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(assessment.router, prefix="/api/assessment")

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "vedaai-backend"}
