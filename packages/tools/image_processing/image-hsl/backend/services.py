import base64
import io
from PIL import Image, ImageEnhance

def hsl_image_processor(image_b64: str = None, hue: int = 0, saturation: float = 1.0, lightness: float = 1.0) -> dict:
    if not image_b64:
        img = Image.new("RGB", (500, 500), color="#3B82F6")
        buffered = io.BytesIO()
        img.save(buffered, format="PNG")
        res_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")
        return {
            "status": "success",
            "hue": hue,
            "saturation": saturation,
            "lightness": lightness,
            "image_data": f"data:image/png;base64,{res_b64}",
            "format": "png"
        }

    if "," in image_b64:
        header, encoded = image_b64.split(",", 1)
    else:
        encoded = image_b64

    img_data = base64.b64decode(encoded)
    img = Image.open(io.BytesIO(img_data)).convert("RGB")

    # Adjust Saturation
    if saturation != 1.0:
        enhancer = ImageEnhance.Color(img)
        img = enhancer.enhance(saturation)

    # Adjust Lightness / Brightness
    if lightness != 1.0:
        enhancer = ImageEnhance.Brightness(img)
        img = enhancer.enhance(lightness)

    buffered = io.BytesIO()
    img.save(buffered, format="PNG")
    result_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")

    return {
        "status": "success",
        "hue": hue,
        "saturation": saturation,
        "lightness": lightness,
        "width": img.width,
        "height": img.height,
        "image_data": f"data:image/png;base64,{result_b64}",
        "format": "png"
    }
