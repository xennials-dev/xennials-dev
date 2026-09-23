import base64
import io
from PIL import Image

def flip_image_processor(image_b64: str = None, flip_h: bool = True, flip_v: bool = False, rotate_deg: int = 0) -> dict:
    if not image_b64:
        img = Image.new("RGB", (500, 500), color="#1E293B")
        if flip_h:
            img = img.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        buffered = io.BytesIO()
        img.save(buffered, format="PNG")
        res_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")
        return {
            "status": "success",
            "flip_h": flip_h,
            "flip_v": flip_v,
            "rotate_deg": rotate_deg,
            "image_data": f"data:image/png;base64,{res_b64}",
            "format": "png"
        }

    if "," in image_b64:
        header, encoded = image_b64.split(",", 1)
    else:
        encoded = image_b64

    img_data = base64.b64decode(encoded)
    img = Image.open(io.BytesIO(img_data)).convert("RGBA")

    if flip_h:
        img = img.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    if flip_v:
        img = img.transpose(Image.Transpose.FLIP_TOP_BOTTOM)
    if rotate_deg in [90, 180, 270]:
        img = img.rotate(-rotate_deg, expand=True)

    buffered = io.BytesIO()
    img.save(buffered, format="PNG")
    result_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")

    return {
        "status": "success",
        "flip_h": flip_h,
        "flip_v": flip_v,
        "rotate_deg": rotate_deg,
        "width": img.width,
        "height": img.height,
        "image_data": f"data:image/png;base64,{result_b64}",
        "format": "png"
    }
