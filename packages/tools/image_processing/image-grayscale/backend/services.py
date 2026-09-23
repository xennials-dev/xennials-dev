import base64
import io
from PIL import Image, ImageOps, ImageEnhance

def grayscale_image_processor(image_b64: str = None, preset: str = "standard") -> dict:
    if not image_b64:
        # Create a sample gradient image
        img = Image.new("RGB", (500, 500), color="#2A3B5C")
        gray = ImageOps.grayscale(img)
        buffered = io.BytesIO()
        gray.save(buffered, format="PNG")
        res_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")
        return {
            "status": "success",
            "preset": preset,
            "image_data": f"data:image/png;base64,{res_b64}",
            "format": "png"
        }

    if "," in image_b64:
        header, encoded = image_b64.split(",", 1)
    else:
        encoded = image_b64

    img_data = base64.b64decode(encoded)
    img = Image.open(io.BytesIO(img_data)).convert("RGB")

    gray = ImageOps.grayscale(img)

    if preset == "noir":
        enhancer = ImageEnhance.Contrast(gray)
        result_img = enhancer.enhance(1.8)
    elif preset == "silver":
        enhancer = ImageEnhance.Contrast(gray)
        contrasted = enhancer.enhance(1.3)
        bright = ImageEnhance.Brightness(contrasted)
        result_img = bright.enhance(1.1)
    elif preset == "sepia":
        # Apply sepia tone tint
        sepia_img = ImageOps.colorize(gray, black="#2D1A0D", white="#F5EBE1")
        result_img = sepia_img
    else:
        result_img = gray

    buffered = io.BytesIO()
    result_img.save(buffered, format="PNG")
    result_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")

    return {
        "status": "success",
        "preset": preset,
        "width": img.width,
        "height": img.height,
        "image_data": f"data:image/png;base64,{result_b64}",
        "format": "png"
    }
