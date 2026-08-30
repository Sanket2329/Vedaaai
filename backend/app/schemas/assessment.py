from pydantic import BaseModel, Field
from typing import List, Optional, Literal

class AssessmentStatus(BaseModel):
    status: str
    progress: int
    message: str

class BoundingBox(BaseModel):
    x: float
    y: float
    width: float
    height: float

class AnswerRegion(BaseModel):
    page: int
    regionId: str
    bbox: BoundingBox
    text: Optional[str] = None
    questionLabel: Optional[str] = None
    confidence: float = 1.0
    status: Optional[str] = None
    reason: Optional[str] = None

class QuestionGrading(BaseModel):
    score: float
    maxScore: float
    status: Literal["correct", "partially_correct", "incorrect", "unanswered", "needs_review"]
    feedback: str
    missingPoints: Optional[List[str]] = None

class MappedAnswer(BaseModel):
    regionIds: List[str]
    pages: List[int]
    text: Optional[str] = None

class QuestionMapping(BaseModel):
    confidence: float
    method: Literal["question_label", "semantic_match", "spatial_context", "continuation", "manual_review"]

class ExtractedQuestion(BaseModel):
    id: str
    number: str
    displayNumber: str
    text: str
    parentNumber: Optional[str] = None
    subPart: Optional[str] = None
    order: int
    maxMarks: Optional[float] = None
    
    # Mapping state
    status: Literal["answered", "unanswered", "low_confidence"] = "unanswered"
    answer: Optional[MappedAnswer] = None
    mapping: Optional[QuestionMapping] = None
    grading: Optional[QuestionGrading] = None

class AssessmentSummary(BaseModel):
    score: float = 0
    maxScore: float = 0
    answered: int = 0
    unanswered: int = 0

class DocumentMeta(BaseModel):
    filename: str
    pages: int

class AssessmentResult(BaseModel):
    assessmentId: str
    questionPaper: DocumentMeta
    answerSheet: DocumentMeta
    questions: List[ExtractedQuestion]
    unmatchedRegions: List[AnswerRegion] = []
    summary: AssessmentSummary = AssessmentSummary()
