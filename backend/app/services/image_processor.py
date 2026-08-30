from PIL import Image
import io
from typing import List, Dict, Any

class ImageProcessor:
    """
    Handles processing individual images if the user uploads an image instead of a PDF.
    """
    
    @staticmethod
    def process_image(image_bytes: bytes) -> List[Dict[str, Any]]:
        """
        Processes a raw image byte stream into our standard page format.
        Returns a list containing one dict (since it's a single page).
        """
        img = Image.open(io.BytesIO(image_bytes))
        
        # Ensure RGB format
        if img.mode != "RGB":
            img = img.convert("RGB")
            
        return [{
            "page_index": 1,
            "image": img,
            "original_width": img.width,
            "original_height": img.height,
            "rendered_width": img.width,
            "rendered_height": img.height,
            "scale_factor_x": 1.0,
            "scale_factor_y": 1.0
        }]
