# PRD: Word Compressor (.docx)

## Overview
Word Compressor optimizes Microsoft Word documents (.docx) by extracting the internal OpenXML archive, downsampling embedded heavy media assets in `word/media/`, and repacking with maximum ZIP_DEFLATED level 9 compression.

## Key Features
- Supports Microsoft Word `.docx` documents
- Automatic detection and optimization of embedded images (PNG, JPEG, TIFF)
- Strips uncompressed thumbnails and excessive revision bloat
- 100% preservation of Word formatting, styles, tables, and text
- Before/After size comparison and 1-click download

## Ports
- Backend: 8060
- Frontend: 3061
