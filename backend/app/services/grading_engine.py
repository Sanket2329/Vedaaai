import google.generativeai as genai
import json
import os
from typing import List
from app.schemas.assessment import ExtractedQuestion, QuestionGrading

def _build_prompt(question: str, max_marks: float, answer_text: str) -> str:
    return f"""
    You are an expert teacher grading a student's answer.
    
    Question: "{question}"
    Maximum Marks: {max_marks if max_marks else 1}
    Student Answer: "{answer_text}"
    
    Evaluate the student's answer.
    Return a JSON object with:
    - "score": A float between 0 and {max_marks if max_marks else 1}
    - "maxScore": {max_marks if max_marks else 1}
    - "status": One of ["correct", "partially_correct", "incorrect", "needs_review"]
    - "feedback": A concise, encouraging explanation of the grade.
    - "missingPoints": A list of short strings mentioning anything missing.
    
    Output ONLY valid JSON.
    """

def _mock_grading(questions: List[ExtractedQuestion]) -> List[ExtractedQuestion]:
    for q in questions:
        if q.status == "answered":
            q.grading = QuestionGrading(
                score=q.maxMarks or 1.0,
                maxScore=q.maxMarks or 1.0,
                status="correct",
                feedback="Good job!",
                missingPoints=[]
            )
    return questions

def grade_questions(questions: List[ExtractedQuestion]) -> List[ExtractedQuestion]:
    """
    Evaluates mapped answers against the original questions.
    """
    if not os.getenv("GEMINI_API_KEY"):
        print("WARNING: GEMINI_API_KEY not set. Using mock grading.")
        return _mock_grading(questions)
        
    model = genai.GenerativeModel('gemini-1.5-flash')
    
    for q in questions:
        if q.status == "answered" and q.answer and q.answer.text:
            try:
                prompt = _build_prompt(q.text, q.maxMarks, q.answer.text)
                response = model.generate_content(
                    prompt,
                    generation_config=genai.types.GenerationConfig(
                        response_mime_type="application/json"
                    )
                )
                
                grade_data = json.loads(response.text)
                q.grading = QuestionGrading(**grade_data)
            except Exception as e:
                print(f"Grading error for question {q.id}: {e}")
                q.grading = QuestionGrading(
                    score=0,
                    maxScore=q.maxMarks or 1.0,
                    status="needs_review",
                    feedback="Grading failed."
                )
                
    return questions
