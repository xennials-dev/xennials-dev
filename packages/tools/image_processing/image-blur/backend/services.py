import base64
import io
from PIL import Image, ImageFilter

def blur_image_processor(image_b64: str = None, blur_type: str = "gaussian", radius: int = 10) -> dict:
    if not image_b64:
        img = Image.new("RGB", (500, 500), color="#1E293B")
        blurred = img.filter(ImageFilter.GaussianBlur(radius=radius))
        buffered = io.BytesIO()
        blurred.save(buffered, format="PNG")
        res_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")
        return {
            "status": "success",
            "blur_type": blur_type,
            "radius": radius,
            "image_data": f"data:image/png;base64,{res_b64}",
            "format": "png"
        }

    if "," in image_b64:
        header, encoded = image_b64.split(",", 1)
    else:
        encoded = image_b64

    img_data = base64.b64decode(encoded)
    img = Image.open(io.BytesIO(img_data)).convert("RGBA")

    if blur_type == "box":
        result_img = img.filter(ImageFilter.BoxBlur(radius=radius))
    else:
        result_img = img.filter(ImageFilter.GaussianBlur(radius=radius))

    buffered = io.BytesIO()
    result_img.save(buffered, format="PNG")
    result_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")

    return {
        "status": "success",
        "blur_type": blur_type,
        "radius": radius,
        "width": img.width,
        "height": img.height,
        "image_data": f"data:image/png;base64,{result_b64}",
        "format": "png"
    }
