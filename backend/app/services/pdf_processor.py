import fitz  # PyMuPDF
import io
from PIL import Image
from typing import List, Dict, Any

class PdfProcessor:
    """
    Handles extracting images from PDFs while preserving original page dimensions.
    """
    
    @staticmethod
    def extract_images_from_pdf(pdf_bytes: bytes, dpi: int = 150) -> List[Dict[str, Any]]:
        """
        Extracts each page of a PDF as a PIL Image.
        Returns a list of dicts containing the image, page index, and original dimensions.
        """
        doc = fitz.open(stream=pdf_bytes, filetype="pdf")
        pages_data = []
        
        # Determine scaling based on target DPI (default PyMuPDF is 72 dpi)
        zoom = dpi / 72.0
        mat = fitz.Matrix(zoom, zoom)
        
        for page_index in range(len(doc)):
            page = doc.load_page(page_index)
            rect = page.rect
            
            # Render page to an image
            pix = page.get_pixmap(matrix=mat, alpha=False)
            
            # Convert PyMuPDF pixmap to PIL Image
            img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
            
            pages_data.append({
                "page_index": page_index + 1,
                "image": img,
                "original_width": rect.width,
                "original_height": rect.height,
                "rendered_width": pix.width,
                "rendered_height": pix.height,
                "scale_factor_x": pix.width / rect.width,
                "scale_factor_y": pix.height / rect.height
            })
            
        doc.close()
        return pages_data
