import time
import os
import sys
from typing import Dict, Any

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../core")))
try:
    from ai_client import ai_client
except ImportError:
    class MockAIClient:
        async def generate_image(self, prompt, **kwargs):
            return {"success": True, "image_url": "", "prompt": prompt}
    ai_client = MockAIClient()

TATTOO_STYLES_MAP = {
    "fine_line": "fine-line micro-realism tattoo design, single needle delicate contours, elegant minimalist aesthetic on pure clean white background, tattoo flash sheet",
    "traditional": "American traditional Sailor Jerry tattoo flash art, bold solid black outlines, vintage iconic red gold and green palette, clean white backdrop",
    "irezumi": "classic Japanese Irezumi tattoo masterwork, dramatic dragons and koi with swirling black wind bars and waves, bold traditional ink work",
    "blackwork_dotwork": "sacred geometry blackwork tattoo, intricate stippling dotwork shading, mandalas, high-contrast solid black inks, razor-sharp lines",
    "neo_traditional": "neo-traditional tattoo art, dynamic illustrative line weight, rich gradient color blends, jewel-toned shading, decorative organic framing",
    "biomechanical": "H.R. Giger biomechanical tattoo concept, interlocking cybernetic hydraulics, mechanical muscle fibers and ribbed conduits, 3D anatomical depth"
}

async def process_tattoo_generation(
    concept: str,
    tattoo_style: str = "blackwork_dotwork",
    body_placement: str = "forearm",
    stencil_mode: bool = False
) -> Dict[str, Any]:
    start_time = time.time()

    style_desc = TATTOO_STYLES_MAP.get(tattoo_style, "tattoo flash art")
    stencil_directive = ", pure black thermal lineart stencil on clean white background, zero color fill, transfer paper ready" if stencil_mode else ""
    placement_note = f", tailored for {body_placement} anatomy placement"

    prompt = f"Tattoo flash design of {concept}, {style_desc}{placement_note}{stencil_directive}, 8k vector precision, professional tattoo flash"

    result = await ai_client.generate_image(
        prompt=prompt,
        width=1024,
        height=1024
    )

    inference_time = round((time.time() - start_time) * 1000)

    return {
        "success": True,
        "tattoo_url": result.get("image_url"),
        "concept": concept,
        "tattoo_style": tattoo_style,
        "body_placement": body_placement,
        "stencil_mode": stencil_mode,
        "dimensions": {"width": 1024, "height": 1024},
        "inference_time_ms": inference_time,
        "engine": result.get("mode", "local_diffusers_tattoo")
    }
