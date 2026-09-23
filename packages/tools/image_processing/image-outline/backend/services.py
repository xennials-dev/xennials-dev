import io
import base64
from PIL import Image, ImageFilter, ImageOps
from typing import Dict, Any

class ImageOutlineService:
    @staticmethod
    def generate_outline(
        image_bytes: bytes,
        mode: str = "sketch", # "sketch" (black on white) or "neon" (white on black)
        threshold: int = 128
    ) -> Dict[str, Any]:
        img = Image.open(io.BytesIO(image_bytes)).convert("L")
        
        # Apply edge finding filter
        edges = img.filter(ImageFilter.FIND_EDGES)
        
        if mode == "sketch":
            # Invert so edges are dark lines on white paper
            edges = ImageOps.invert(edges)
            # Thresholding for clean lineart
            if threshold > 0:
                fn = lambda x: 0 if x < threshold else 255
                edges = edges.point(fn, mode='1').convert("L")
        else: # neon / raw edges
            if threshold > 0:
                fn = lambda x: 255 if x > threshold else 0
                edges = edges.point(fn, mode='1').convert("L")
                
        out_buf = io.BytesIO()
        edges.save(out_buf, format="PNG")
        b64 = base64.b64encode(out_buf.getvalue()).decode("utf-8")
        
        return {
            "mode": mode,
            "threshold": threshold,
            "data": f"data:image/png;base64,{b64}"
        }
