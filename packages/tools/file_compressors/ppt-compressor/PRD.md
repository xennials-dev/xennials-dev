# PRD: PPT Compressor (.pptx)

## Overview
PPT Compressor reduces the file size of Microsoft PowerPoint presentations (.pptx) by extracting the OpenXML presentation archive, compressing high-res embedded graphics in `ppt/media/`, and repacking with maximum ZIP_DEFLATED level 9 compression without altering slide layouts or animations.

## Key Features
- Supports Microsoft PowerPoint `.pptx` presentations
- Automatic downsampling and recompression of slide media in `ppt/media/`
- Strips uncompressed thumbnails and obsolete layout blobs
- 100% preservation of slide animations, text fonts, transitions, and slide master layouts
- Before/After size savings calculator and 1-click download

## Ports
- Backend: 8062
- Frontend: 3063
