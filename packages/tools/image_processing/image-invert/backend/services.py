import base64
import io
from PIL import Image, ImageOps

def invert_image_processor(image_b64: str = None, mode: str = "rgb_negative") -> dict:
    if not image_b64:
        # Generate an aesthetic demo sample to demonstrate inversion
        img = Image.new("RGB", (500, 500), color="#1E293B")
        # Invert it
        inverted = ImageOps.invert(img)
        buffered = io.BytesIO()
        inverted.save(buffered, format="PNG")
        res_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")
        return {
            "status": "success",
            "mode": mode,
            "image_data": f"data:image/png;base64,{res_b64}",
            "format": "png"
        }

    # Extract raw base64
    if "," in image_b64:
        header, encoded = image_b64.split(",", 1)
    else:
        encoded = image_b64

    img_data = base64.b64decode(encoded)
    img = Image.open(io.BytesIO(img_data)).convert("RGB")

    if mode == "solarize":
        result_img = ImageOps.solarize(img, threshold=128)
    else:
        result_img = ImageOps.invert(img)

    buffered = io.BytesIO()
    result_img.save(buffered, format="PNG")
    result_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")

    return {
        "status": "success",
        "mode": mode,
        "width": img.width,
        "height": img.height,
        "image_data": f"data:image/png;base64,{result_b64}",
        "format": "png"
    }
