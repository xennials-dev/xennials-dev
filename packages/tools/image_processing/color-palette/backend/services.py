import io
from PIL import Image
from typing import List, Dict, Any

class ColorPaletteService:
    @staticmethod
    def extract_palette(image_bytes: bytes, num_colors: int = 6) -> Dict[str, Any]:
        num_colors = max(3, min(num_colors, 16))
        img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        
        # Resize image for fast quantization
        img = img.resize((150, 150))
        
        # Use Pillow adaptive palette quantization
        paletted = img.quantize(colors=num_colors, method=Image.Quantize.MEDIANCUT)
        palette_bytes = paletted.getpalette()[:num_colors * 3]
        
        # Count frequency of each color
        color_counts = paletted.getcolors()
        total_pixels = sum(c[0] for c in color_counts) if color_counts else 150*150
        
        # Build swatches
        swatches = []
        for i in range(num_colors):
            r = palette_bytes[i * 3]
            g = palette_bytes[i * 3 + 1]
            b = palette_bytes[i * 3 + 2]
            hex_val = f"#{r:02x}{g:02x}{b:02x}".upper()
            
            # Find matching count
            count = 0
            for c_count, c_idx in (color_counts or []):
                if c_idx == i:
                    count = c_count
                    break
                    
            pct = round((count / total_pixels) * 100, 1)
            
            swatches.append({
                "hex": hex_val,
                "rgb": [r, g, b],
                "percentage": pct
            })
            
        swatches.sort(key=lambda x: x["percentage"], reverse=True)
        
        return {
            "num_colors": len(swatches),
            "swatches": swatches
        }
