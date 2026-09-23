# Product Requirements Document (PRD)
## Tool #7: Image to Text (OCR & Structured Data Extractor)

### 1. Overview
The Image to Text OCR engine extracts raw, formatted, and structured textual content from receipts, documents, code screenshots, infographics, and handwritten notes using local vision LLMs (LLaVA / Nougat) or local Tesseract OCR.

### 2. Core Features
- **Multi-Type Text Extraction**:
  - `Raw Text` (verbatim extracted text preserving line breaks).
  - `Markdown Document` (headers, lists, tables preserved in GFM).
  - `JSON Structured Data` (key-value schema extraction for invoices, forms, ID cards).
  - `Source Code Extraction` (preserves indentation, language tagging, and symbols).
- **Language Detection & Multilingual Support**: Automatic detection across Latin, CJK, and Cyrillic scripts.
- **Bounding Box Overlay**: Visual inspection of detected text regions over original image.
- **Export Formats**: Copy to clipboard, download as TXT, Markdown (.md), or JSON.
- **Local AI Privacy**: 100% air-gapped; sensitive documents never leave the local environment.

### 3. User Inputs
- `image` (base64 string, required): Uploaded document or photo.
- `mode` (enum: "raw", "markdown", "structured_json", "code").
- `language` (string, default "auto").

### 4. Edge Cases & Handling
- **Skewed or Rotated Documents**: Pre-processes with orientation correction.
- **Low Contrast / Faded Ink**: Applies Otsu thresholding and contrast normalization.

### 5. Expected Output
```json
{
  "success": true,
  "text": "# Invoice INV-2026-001\n\nTotal: $1,450.00...",
  "mode": "markdown",
  "confidence": 0.98,
  "lines_count": 18,
  "inference_time_ms": 620,
  "engine": "local_tesseract_vision"
}
```
