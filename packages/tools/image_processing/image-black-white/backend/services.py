import base64
import io
from PIL import Image, ImageOps

def threshold_image_processor(image_b64: str = None, threshold: int = 128, dither: bool = False, invert: bool = False) -> dict:
    if not image_b64:
        # Create a sample binary image
        img = Image.new("L", (500, 500), color=200)
        bw = img.point(lambda p: 255 if p > threshold else 0)
        buffered = io.BytesIO()
        bw.save(buffered, format="PNG")
        res_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")
        return {
            "status": "success",
            "threshold": threshold,
            "dither": dither,
            "image_data": f"data:image/png;base64,{res_b64}",
            "format": "png"
        }

    if "," in image_b64:
        header, encoded = image_b64.split(",", 1)
    else:
        encoded = image_b64

    img_data = base64.b64decode(encoded)
    img = Image.open(io.BytesIO(img_data)).convert("L")

    if dither:
        # 1-bit Floyd-Steinberg dither
        result_img = img.convert("1", dither=Image.Dither.FLOYDSTEINBERG).convert("L")
    else:
        # Hard binary threshold
        result_img = img.point(lambda p: 255 if p > threshold else 0)

    if invert:
        result_img = ImageOps.invert(result_img)

    buffered = io.BytesIO()
    result_img.save(buffered, format="PNG")
    result_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")

    return {
        "status": "success",
        "threshold": threshold,
        "dither": dither,
        "width": img.width,
        "height": img.height,
        "image_data": f"data:image/png;base64,{result_b64}",
        "format": "png"
    }
