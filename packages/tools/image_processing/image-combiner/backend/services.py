import io
import base64
from PIL import Image, ImageOps
from typing import List, Dict, Any

class ImageCombinerService:
    @staticmethod
    def combine_images(
        images_bytes: List[bytes],
        orientation: str = "horizontal", # "horizontal" or "vertical"
        gap: int = 10,
        margin: int = 10,
        bg_color: str = "#030712"
    ) -> Dict[str, Any]:
        if not images_bytes:
            raise ValueError("At least one image is required")
            
        imgs = [Image.open(io.BytesIO(b)).convert("RGBA") for b in images_bytes]
        
        if orientation == "horizontal":
            # Match heights to the smallest image height
            min_h = min(im.height for im in imgs)
            resized = [im.resize((int(im.width * min_h / im.height), min_h), Image.Resampling.LANCZOS) for im in imgs]
            total_w = sum(im.width for im in resized) + (len(resized) - 1) * gap + 2 * margin
            total_h = min_h + 2 * margin
            
            canvas = Image.new("RGBA", (total_w, total_h), bg_color)
            curr_x = margin
            for im in resized:
                canvas.paste(im, (curr_x, margin), im)
                curr_x += im.width + gap
        else: # vertical
            # Match widths to the smallest image width
            min_w = min(im.width for im in imgs)
            resized = [im.resize((min_w, int(im.height * min_w / im.width)), Image.Resampling.LANCZOS) for im in imgs]
            total_w = min_w + 2 * margin
            total_h = sum(im.height for im in resized) + (len(resized) - 1) * gap + 2 * margin
            
            canvas = Image.new("RGBA", (total_w, total_h), bg_color)
            curr_y = margin
            for im in resized:
                canvas.paste(im, (margin, curr_y), im)
                curr_y += im.height + gap
                
        out_buf = io.BytesIO()
        canvas.save(out_buf, format="PNG")
        b64 = base64.b64encode(out_buf.getvalue()).decode("utf-8")
        
        return {
            "orientation": orientation,
            "width": canvas.width,
            "height": canvas.height,
            "count": len(imgs),
            "data": f"data:image/png;base64,{b64}"
        }
