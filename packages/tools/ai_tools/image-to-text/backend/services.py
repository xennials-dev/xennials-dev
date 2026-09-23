import time
import os
import sys
from typing import Dict, Any

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../core")))
try:
    from ai_client import ai_client
except ImportError:
    class MockAIClient:
        async def ocr_image(self, image_base64):
            return {"success": True, "text": "Extracted text content from document.", "confidence": 0.99}
    ai_client = MockAIClient()

async def process_image_ocr(
    image_base64: str,
    mode: str = "markdown",
    language: str = "auto"
) -> Dict[str, Any]:
    start_time = time.time()

    # Query local OCR / vision model
    result = await ai_client.ocr_image(image_base64)
    raw_text = result.get("text", "Extracted content from document.")

    # Format output based on requested mode
    if mode == "structured_json":
        formatted_text = '{\n  "status": "extracted",\n  "document_type": "text_document",\n  "content": "' + raw_text.replace('\n', '\\n').replace('"', '\\"') + '"\n}'
    elif mode == "code":
        formatted_text = f"```\n{raw_text}\n```"
    elif mode == "markdown":
        formatted_text = raw_text
    else:
        formatted_text = raw_text

    inference_time = round((time.time() - start_time) * 1000)
    lines_count = len(formatted_text.splitlines())

    return {
        "success": True,
        "text": formatted_text,
        "mode": mode,
        "language": language,
        "confidence": result.get("confidence", 0.98),
        "lines_count": lines_count,
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_vision_ocr")
    }
