import base64
import io
from PIL import Image, ImageOps

def resize_image_processor(image_b64: str = None, target_w: int = 800, target_h: int = 600, mode: str = "fit") -> dict:
    if not image_b64:
        img = Image.new("RGB", (target_w, target_h), color="#0F172A")
        buffered = io.BytesIO()
        img.save(buffered, format="PNG")
        res_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")
        return {
            "status": "success",
            "width": target_w,
            "height": target_h,
            "image_data": f"data:image/png;base64,{res_b64}",
            "format": "png"
        }

    if "," in image_b64:
        header, encoded = image_b64.split(",", 1)
    else:
        encoded = image_b64

    img_data = base64.b64decode(encoded)
    img = Image.open(io.BytesIO(img_data)).convert("RGBA")

    if mode == "cover":
        resized = ImageOps.fit(img, (target_w, target_h), method=Image.Resampling.LANCZOS)
    elif mode == "exact":
        resized = img.resize((target_w, target_h), Image.Resampling.LANCZOS)
    else: # fit / contain
        img.thumbnail((target_w, target_h), Image.Resampling.LANCZOS)
        resized = img

    buffered = io.BytesIO()
    resized.save(buffered, format="PNG")
    result_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")

    return {
        "status": "success",
        "width": resized.width,
        "height": resized.height,
        "mode": mode,
        "image_data": f"data:image/png;base64,{result_b64}",
        "format": "png"
    }
