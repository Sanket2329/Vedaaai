import google.generativeai as genai
import json
import os
import uuid
from PIL import Image
from typing import List, Dict, Any
from app.schemas.assessment import AnswerRegion, BoundingBox

def _build_prompt(page_width: int, page_height: int) -> str:
    return f"""
    You are an expert educational AI.
    This image is a handwritten student answer sheet page (Width: {page_width}, Height: {page_height}).
    
    Your task is to identify and bound EVERY discrete handwritten answer region.
    
    RULES:
    1. Identify the question label (e.g., "Q4", "Ans 2") if present.
    2. Create a bounding box that tightly encompasses the label AND the handwritten answer text/diagrams.
    3. If an answer continues from the previous page without a label, create a bounding box for it with questionLabel as null.
    4. Bounding boxes must use NORMALIZED coordinates (0.0 to 1.0) relative to the image dimensions.
       (x, y is the top-left corner).
       Ensure: 0 <= x <= 1, 0 <= y <= 1, 0 <= width <= 1, 0 <= height <= 1.
    
    Return the result strictly as a JSON list of objects. Each object must have:
    - "bbox": {{ "x": float, "y": float, "width": float, "height": float }} (Normalized 0.0-1.0)
    - "questionLabel": The detected label string, or null if none
    - "text": A brief transcript or snippet of the handwriting (first few words)
    - "confidence": Float between 0.0 and 1.0 indicating how confident you are this is a distinct answer block
    
    Output ONLY valid JSON.
    """

def _mock_detection() -> List[AnswerRegion]:
    return [
        AnswerRegion(
            page=1,
            regionId="reg_1",
            bbox=BoundingBox(x=0.1, y=0.1, width=0.8, height=0.3),
            questionLabel="1.",
            text="The capital of France is Paris.",
            confidence=0.95
        ),
        AnswerRegion(
            page=1,
            regionId="reg_2",
            bbox=BoundingBox(x=0.1, y=0.45, width=0.8, height=0.4),
            questionLabel="2.",
            text="Photosynthesis is the process...",
            confidence=0.92
        )
    ]

def detect_answers(images: List[Dict[str, Any]]) -> List[AnswerRegion]:
    """
    Uses Gemini to identify handwritten answer regions on an answer sheet.
    """
    if not os.getenv("GEMINI_API_KEY"):
        print("WARNING: GEMINI_API_KEY not set. Returning mock answer regions.")
        return _mock_detection()
        
    all_regions = []
    model = genai.GenerativeModel('gemini-3.5-flash-lite')
    
    for img_data in images:
        page_index = img_data["page_index"]
        img: Image.Image = img_data["image"]
        
        try:
            prompt = _build_prompt(img.width, img.height)
            response = model.generate_content(
                [img, prompt],
                generation_config=genai.types.GenerationConfig(
                    response_mime_type="application/json"
                )
            )
            
            regions_data = json.loads(response.text)
            
            for r_data in regions_data:
                region = AnswerRegion(
                    page=page_index,
                    regionId=f"region_{uuid.uuid4().hex[:8]}",
                    bbox=BoundingBox(**r_data["bbox"]),
                    questionLabel=r_data.get("questionLabel"),
                    text=r_data.get("text"),
                    confidence=r_data.get("confidence", 1.0)
                )
                all_regions.append(region)
                
        except Exception as e:
            print(f"Detection error on page {page_index}: {e}")
            
    return all_regions
