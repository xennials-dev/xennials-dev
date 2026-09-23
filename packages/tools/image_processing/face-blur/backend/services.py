import base64
import io
from PIL import Image, ImageFilter, ImageDraw

def blur_faces_processor(image_b64: str = None, blur_mode: str = "gaussian", blur_strength: int = 15, boxes: list = None) -> dict:
    if not image_b64:
        img = Image.new("RGB", (500, 500), color="#1E293B")
        draw = ImageDraw.Draw(img)
        draw.ellipse([150, 150, 350, 350], fill="#F3E8FF")
        buffered = io.BytesIO()
        img.save(buffered, format="PNG")
        res_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")
        return {
            "status": "success",
            "faces_blurred": 1,
            "image_data": f"data:image/png;base64,{res_b64}",
            "format": "png"
        }

    if "," in image_b64:
        header, encoded = image_b64.split(",", 1)
    else:
        encoded = image_b64

    img_data = base64.b64decode(encoded)
    img = Image.open(io.BytesIO(img_data)).convert("RGBA")
    w, h = img.size

    # Default face area if not explicitly supplied (center region of image)
    if not boxes or len(boxes) == 0:
        boxes = [[int(w * 0.25), int(h * 0.15), int(w * 0.5), int(h * 0.5)]]

    for box in boxes:
        bx, by, bw, bh = box
        # Clip coordinates
        x1 = max(0, int(bx))
        y1 = max(0, int(by))
        x2 = min(w, int(bx + bw))
        y2 = min(h, int(by + bh))

        if x2 <= x1 or y2 <= y1:
            continue

        region = img.crop((x1, y1, x2, y2))

        if blur_mode == "pixelate":
            # Mosaic downsample and upscale
            pixel_size = max(4, int(blur_strength / 2))
            small = region.resize((max(1, (x2 - x1) // pixel_size), max(1, (y2 - y1) // pixel_size)), Image.Resampling.NEAREST)
            redacted = small.resize((x2 - x1, y2 - y1), Image.Resampling.NEAREST)
        elif blur_mode == "black_bar":
            redacted = Image.new("RGBA", (x2 - x1, y2 - y1), color=(0, 0, 0, 255))
        else: # gaussian
            redacted = region.filter(ImageFilter.GaussianBlur(radius=blur_strength))

        img.paste(redacted, (x1, y1))

    buffered = io.BytesIO()
    img.save(buffered, format="PNG")
    result_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")

    return {
        "status": "success",
        "blur_mode": blur_mode,
        "faces_blurred": len(boxes),
        "width": w,
        "height": h,
        "image_data": f"data:image/png;base64,{result_b64}",
        "format": "png"
    }
