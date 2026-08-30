from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks, Depends
from sqlalchemy.orm import Session
from typing import List, Dict, Any, Optional
from pydantic import BaseModel
import uuid
import os
import shutil

from app.schemas.assessment import AssessmentStatus, AssessmentResult, AssessmentSummary, DocumentMeta
from app.services.pdf_processor import PdfProcessor
from app.services.image_processor import ImageProcessor
from app.services.question_extractor import extract_questions
from app.services.answer_detector import detect_answers
from app.services.mapping_engine import MappingEngine
from app.services.grading_engine import grade_questions
from app.db.database import get_db, SessionLocal
from app.db.models import AssessmentDB

router = APIRouter()

# Ensure uploads directory exists
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

class UploadResponse(BaseModel):
    assessmentId: str
    message: str

def get_file_bytes(file_path: str) -> bytes:
    with open(file_path, "rb") as f:
        return f.read()

def _process_file(file_path: str) -> List[Dict[str, Any]]:
    file_bytes = get_file_bytes(file_path)
    if file_path.lower().endswith('.pdf'):
        return PdfProcessor.extract_images_from_pdf(file_bytes)
    else:
        return ImageProcessor.process_image(file_bytes)

def update_status(assessment_id: str, status: AssessmentStatus):
    db = SessionLocal()
    try:
        assessment = db.query(AssessmentDB).filter(AssessmentDB.id == assessment_id).first()
        if assessment:
            assessment.status = status.model_dump()
            db.commit()
    finally:
        db.close()

def run_assessment_pipeline(assessment_id: str, qp_path: str, as_path: str, qp_filename: str, as_filename: str):
    try:
        # 1. Process files into images
        update_status(assessment_id, AssessmentStatus(status="extracting_questions", progress=15, message="Reading files..."))
        qp_pages_data = _process_file(qp_path)
        as_pages_data = _process_file(as_path)

        # Save pages as individual images for the frontend to consume
        for page_data in as_pages_data:
            page_index = page_data["page_index"]
            img = page_data["image"]
            img_path = os.path.join(UPLOAD_DIR, f"{assessment_id}_as_page_{page_index}.jpg")
            img.save(img_path, "JPEG")


        # 2. Extract Questions
        update_status(assessment_id, AssessmentStatus(status="extracting_questions", progress=30, message="Extracting questions using AI..."))
        qp_images = [page["image"] for page in qp_pages_data]
        extracted_questions = extract_questions(qp_images)

        # 3. Detect Answers
        update_status(assessment_id, AssessmentStatus(status="detecting_answers", progress=50, message="Scanning handwritten answers..."))
        answer_regions = detect_answers(as_pages_data)

        # 4. Map Answers
        update_status(assessment_id, AssessmentStatus(status="mapping_answers", progress=70, message="Mapping answers to questions..."))
        mapped_questions, unmatched_regions = MappingEngine().map_answers(extracted_questions, answer_regions)

        # 5. Grade Answers
        update_status(assessment_id, AssessmentStatus(status="grading_answers", progress=85, message="Grading submissions..."))
        graded_questions = grade_questions(mapped_questions)

        # 6. Finalize Summary
        score = sum(q.grading.score for q in graded_questions if q.grading)
        max_score = sum(q.grading.maxScore for q in graded_questions if q.grading)
        answered = sum(1 for q in graded_questions if q.status == "answered")
        unanswered = len(graded_questions) - answered

        result = AssessmentResult(
            assessmentId=assessment_id,
            questionPaper=DocumentMeta(filename=qp_filename, pages=len(qp_pages_data)),
            answerSheet=DocumentMeta(filename=as_filename, pages=len(as_pages_data)),
            questions=graded_questions,
            unmatchedRegions=unmatched_regions,
            summary=AssessmentSummary(
                score=score,
                maxScore=max_score,
                answered=answered,
                unanswered=unanswered
            )
        )

        db = SessionLocal()
        try:
            assessment = db.query(AssessmentDB).filter(AssessmentDB.id == assessment_id).first()
            if assessment:
                assessment.result = result.model_dump()
                assessment.status = AssessmentStatus(status="completed", progress=100, message="Processing complete.").model_dump()
                db.commit()
        finally:
            db.close()

    except Exception as e:
        print(f"Pipeline failed: {e}")
        update_status(assessment_id, AssessmentStatus(status="failed", progress=0, message=f"Error: {str(e)}"))


@router.post("/upload", response_model=UploadResponse)
async def upload_files(
    questionPaper: UploadFile = File(...),
    answerSheet: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """
    Upload both the question paper and answer sheet.
    """
    if not questionPaper.filename or not answerSheet.filename:
         raise HTTPException(status_code=400, detail="Missing files")
    
    assessment_id = str(uuid.uuid4())
    
    qp_path = os.path.join(UPLOAD_DIR, f"{assessment_id}_qp_{questionPaper.filename}")
    as_path = os.path.join(UPLOAD_DIR, f"{assessment_id}_as_{answerSheet.filename}")
    
    with open(qp_path, "wb") as buffer:
        shutil.copyfileobj(questionPaper.file, buffer)
        
    with open(as_path, "wb") as buffer:
        shutil.copyfileobj(answerSheet.file, buffer)

    initial_status = AssessmentStatus(status="pending", progress=0, message="Files uploaded.")
    
    new_assessment = AssessmentDB(
        id=assessment_id,
        qp_path=qp_path,
        as_path=as_path,
        qp_filename=questionPaper.filename,
        as_filename=answerSheet.filename,
        status=initial_status.model_dump(),
        result=None
    )
    db.add(new_assessment)
    db.commit()
    
    return UploadResponse(
        assessmentId=assessment_id,
        message="Files uploaded successfully"
    )

@router.post("/{assessment_id}/process")
async def start_processing(assessment_id: str, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    """
    Start the extraction and mapping pipeline for a given assessment.
    """
    assessment = db.query(AssessmentDB).filter(AssessmentDB.id == assessment_id).first()
    if not assessment:
        raise HTTPException(status_code=404, detail="Assessment not found")
        
    background_tasks.add_task(
        run_assessment_pipeline,
        assessment_id=assessment.id,
        qp_path=assessment.qp_path,
        as_path=assessment.as_path,
        qp_filename=assessment.qp_filename,
        as_filename=assessment.as_filename
    )
    
    return {"message": "Processing started", "assessmentId": assessment_id}

@router.get("/{assessment_id}/status", response_model=AssessmentStatus)
async def get_status(assessment_id: str, db: Session = Depends(get_db)):
    """
    Get the current processing status.
    """
    assessment = db.query(AssessmentDB).filter(AssessmentDB.id == assessment_id).first()
    if not assessment or not assessment.status:
        raise HTTPException(status_code=404, detail="Assessment not found")
        
    return AssessmentStatus(**assessment.status)

@router.get("/{assessment_id}/results", response_model=AssessmentResult)
async def get_results(assessment_id: str, db: Session = Depends(get_db)):
    """
    Get the final assessment mapping results.
    """
    assessment = db.query(AssessmentDB).filter(AssessmentDB.id == assessment_id).first()
    if not assessment:
        raise HTTPException(status_code=404, detail="Assessment not found")
        
    if not assessment.result:
        raise HTTPException(status_code=400, detail="Results not ready")
        
    return AssessmentResult(**assessment.result)
