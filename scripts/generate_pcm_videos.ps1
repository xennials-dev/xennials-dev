# Launch PCM Site Video Generation with the configured virtual environment
param(
    [string]$Asset = "all",
    [string]$OutDir = "./public/videos"
)

$VenvPython = "C:\Users\tee\.gemini\antigravity-ide\scratch\Phased-Consistency-Model\.venv\Scripts\python.exe"

if (-not (Test-Path $VenvPython)) {
    $VenvPython = "python"
}

Write-Host "=== Running Phased Consistency Model (PCM) Video Generator ===" -ForegroundColor Cyan
Write-Host "Python Interpreter: $VenvPython" -ForegroundColor Gray
Write-Host "Target Asset: $Asset" -ForegroundColor Gray
Write-Host "Output Directory: $OutDir" -ForegroundColor Gray

& $VenvPython "scripts\generate_pcm_site_mp4s.py" --asset $Asset --outdir $OutDir
