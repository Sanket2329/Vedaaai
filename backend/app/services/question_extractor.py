import google.generativeai as genai
import json
import os
from PIL import Image
from typing import List, Dict, Any
from app.schemas.assessment import ExtractedQuestion

def _build_prompt() -> str:
    return """
    You are an expert educational AI assistant.
    I am providing you with images of a question paper.
    Your task is to extract EVERY question exactly as it appears.
    
    RULES:
    1. Preserve the original printed order.
    2. Preserve the original numbering.
    3. If there are sub-parts (e.g., 11(a), 11(b)), treat each as a SEPARATE question. 
       Do not merge them into a single question.
       Example: "11. (a) Foo (b) Bar" becomes two questions: "11(a) Foo" and "11(b) Bar".
    4. Do NOT invent or hallucinate any questions.
    5. Extract the maximum marks if visible (as a number).
    
    Return the result strictly as a JSON list of objects. Each object must have these exact keys:
    - "id": A unique string ID (e.g., "q_11_a")
    - "number": The normalized number (e.g., "11(a)")
    - "displayNumber": The number as it appears (e.g., "11. (a)")
    - "text": The full text of the question
    - "parentNumber": The main question number if it's a sub-part (e.g., "11"), else null
    - "subPart": The sub-part identifier if it's a sub-part (e.g., "a"), else null
    - "order": Integer representing the order it appeared (1, 2, 3...)
    - "maxMarks": The marks assigned, as a float, or null if not found
    
    Output ONLY valid JSON.
    """

def _mock_extraction() -> List[ExtractedQuestion]:
    mock_data = [
        {
            "id": "q1",
            "number": "1",
            "displayNumber": "1.",
            "text": "What is the capital of France?",
            "order": 1,
            "maxMarks": 2
        },
        {
            "id": "q2",
            "number": "2",
            "displayNumber": "2.",
            "text": "Explain photosynthesis.",
            "order": 2,
            "maxMarks": 5
        }
    ]
    return [ExtractedQuestion(**q) for q in mock_data]

def extract_questions(images: List[Image.Image]) -> List[ExtractedQuestion]:
    """
    Uses Gemini to extract questions from images of a question paper.
    """
    if not os.getenv("GEMINI_API_KEY"):
        print("WARNING: GEMINI_API_KEY not set. Returning mock data.")
        return _mock_extraction()
        
    try:
        model = genai.GenerativeModel('gemini-3.5-flash-lite')
        prompt = _build_prompt()
        # Pass all images and the prompt to the model
        contents = images + [prompt]
        
        response = model.generate_content(
            contents,
            generation_config=genai.types.GenerationConfig(
                response_mime_type="application/json"
            )
        )
        
        # The model should return a JSON array
        result_text = response.text
        questions_data = json.loads(result_text)
        
        # Validate with Pydantic
        extracted_questions = []
        for q_data in questions_data:
            # Add default fields for mapping state
            q_data['status'] = "unanswered"
            extracted_questions.append(ExtractedQuestion(**q_data))
            
        return extracted_questions
        
    except Exception as e:
        print(f"Extraction error: {e}")
        # Fallback to mock on error
        return _mock_extraction()
