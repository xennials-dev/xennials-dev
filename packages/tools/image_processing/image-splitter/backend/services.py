import io
import base64
from PIL import Image
from typing import List, Dict, Any

class ImageSplitterService:
    @staticmethod
    def split_image(image_bytes: bytes, rows: int = 3, cols: int = 3) -> Dict[str, Any]:
        img = Image.open(io.BytesIO(image_bytes)).convert("RGBA")
        width, height = img.size
        
        rows = max(1, min(rows, 10))
        cols = max(1, min(cols, 10))
        
        tile_w = width // cols
        tile_h = height // rows
        
        tiles = []
        for r in range(rows):
            for c in range(cols):
                box = (c * tile_w, r * tile_h, (c + 1) * tile_w if c < cols - 1 else width, (r + 1) * tile_h if r < rows - 1 else height)
                tile = img.crop(box)
                
                buf = io.BytesIO()
                tile.save(buf, format="PNG")
                b64 = base64.b64encode(buf.getvalue()).decode("utf-8")
                
                tiles.append({
                    "row": r,
                    "col": c,
                    "index": r * cols + c,
                    "width": box[2] - box[0],
                    "height": box[3] - box[1],
                    "data": f"data:image/png;base64,{b64}"
                })
                
        return {
            "rows": rows,
            "cols": cols,
            "total_tiles": len(tiles),
            "original_width": width,
            "original_height": height,
            "tiles": tiles
        }
