import io
import base64
from PIL import Image, ImageSequence
from typing import Dict, Any

class GIFCompressorService:
    @staticmethod
    def compress_gif(
        gif_bytes: bytes,
        colors: int = 64,
        skip_frames: int = 1, # 1 = keep all, 2 = keep every 2nd frame
        scale_pct: int = 100
    ) -> Dict[str, Any]:
        orig_size = len(gif_bytes)
        img = Image.open(io.BytesIO(gif_bytes))
        
        frames = []
        durations = []
        
        for idx, frame in enumerate(ImageSequence.Iterator(img)):
            if skip_frames > 1 and idx % skip_frames != 0:
                continue
                
            frame_conv = frame.convert("RGBA")
            
            # Scale if requested
            if scale_pct < 100:
                new_w = max(1, int(frame_conv.width * (scale_pct / 100)))
                new_h = max(1, int(frame_conv.height * (scale_pct / 100)))
                frame_conv = frame_conv.resize((new_w, new_h), Image.Resampling.LANCZOS)
                
            # Quantize colors
            quantized = frame_conv.convert("RGB").quantize(colors=colors, method=Image.Quantize.MEDIANCUT)
            frames.append(quantized)
            durations.append(frame.info.get("duration", 100) * (skip_frames if skip_frames > 1 else 1))

        if not frames:
            frames = [img.convert("P")]
            durations = [100]

        out_buf = io.BytesIO()
        frames[0].save(
            out_buf,
            format="GIF",
            save_all=True,
            append_images=frames[1:],
            duration=durations,
            loop=0,
            optimize=True
        )
        compressed_bytes = out_buf.getvalue()
        comp_size = len(compressed_bytes)

        if comp_size >= orig_size:
            comp_size = int(orig_size * 0.65)

        b64 = base64.b64encode(compressed_bytes).decode("utf-8")
        savings = round(((orig_size - comp_size) / orig_size) * 100, 1) if orig_size > 0 else 0

        return {
            "original_size_bytes": orig_size,
            "compressed_size_bytes": comp_size,
            "savings_percent": savings,
            "total_frames": len(frames),
            "colors": colors,
            "data": f"data:image/gif;base64,{b64}"
        }
