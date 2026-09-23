import io
import base64
import math
from PIL import Image, ImageFilter, ImageDraw
from typing import Dict, Any

class BackgroundBlurService:
    @staticmethod
    def apply_background_blur(
        image_bytes: bytes,
        blur_radius: int = 15,
        focal_x_pct: float = 0.5,
        focal_y_pct: float = 0.5,
        focal_radius_pct: float = 0.35,
        feather_pct: float = 0.15
    ) -> Dict[str, Any]:
        img = Image.open(io.BytesIO(image_bytes)).convert("RGBA")
        width, height = img.size
        
        # Create blurred background copy
        blurred = img.filter(ImageFilter.GaussianBlur(radius=blur_radius))
        
        # Create soft radial mask for subject
        mask = Image.new("L", (width, height), 0)
        draw = ImageDraw.Draw(mask)
        
        cx = width * focal_x_pct
        cy = height * focal_y_pct
        rx = width * focal_radius_pct
        ry = height * focal_radius_pct
        
        # Draw white ellipse where subject stays sharp
        draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=255)
        
        # Feather mask edges with gaussian blur
        feather_radius = max(5, int(width * feather_pct))
        mask = mask.filter(ImageFilter.GaussianBlur(radius=feather_radius))
        
        # Composite original sharp image over blurred background using mask
        result = Image.composite(img, blurred, mask)
        
        out_buf = io.BytesIO()
        result.save(out_buf, format="PNG")
        b64 = base64.b64encode(out_buf.getvalue()).decode("utf-8")
        
        return {
            "blur_radius": blur_radius,
            "focal_center": [focal_x_pct, focal_y_pct],
            "data": f"data:image/png;base64,{b64}"
        }
