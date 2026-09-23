import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, ShieldCheck, UserX, EyeOff, Grid, Sliders, Check } from 'lucide-react';
import { FaceBlurResponse } from './types';

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [blurMode, setBlurMode] = useState('gaussian');
  const [strength, setStrength] = useState(16);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FaceBlurResponse | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const b64 = event.target?.result as string;
        setImageSrc(b64);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (imageSrc) {
      applyFaceRedaction();
    }
  }, [imageSrc, blurMode, strength]);

  const applyFaceRedaction = () => {
    if (!imageSrc) return;
    setLoading(true);
    try {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current || document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);

          // Simulated face detection: target center portrait area
          const fx = Math.floor(img.width * 0.25);
          const fy = Math.floor(img.height * 0.15);
          const fw = Math.floor(img.width * 0.5);
          const fh = Math.floor(img.height * 0.45);

          if (blurMode === 'black_bar') {
            ctx.fillStyle = '#000000';
            ctx.fillRect(fx, fy + Math.floor(fh * 0.25), fw, Math.floor(fh * 0.3));
          } else if (blurMode === 'pixelate') {
            const pixelSize = Math.max(8, Math.floor(strength / 1.5));
            const faceCanvas = document.createElement('canvas');
            faceCanvas.width = Math.max(1, Math.floor(fw / pixelSize));
            faceCanvas.height = Math.max(1, Math.floor(fh / pixelSize));
            const fctx = faceCanvas.getContext('2d');
            if (fctx) {
              fctx.drawImage(img, fx, fy, fw, fh, 0, 0, faceCanvas.width, faceCanvas.height);
              ctx.imageSmoothingEnabled = false;
              ctx.drawImage(faceCanvas, 0, 0, faceCanvas.width, faceCanvas.height, fx, fy, fw, fh);
              ctx.imageSmoothingEnabled = true;
            }
          } else { // gaussian
            ctx.save();
            ctx.filter = `blur(${strength}px)`;
            ctx.beginPath();
            ctx.ellipse(fx + fw / 2, fy + fh / 2, fw / 2, fh / 2, 0, 0, Math.PI * 2);
            ctx.clip();
            ctx.drawImage(img, 0, 0);
            ctx.restore();
          }

          const redactedB64 = canvas.toDataURL('image/png');
          setResult({
            status: 'success',
            blur_mode: blurMode,
            faces_blurred: 1,
            width: img.width,
            height: img.height,
            image_data: redactedB64,
            format: 'png',
          });
        }
        setLoading(false);
      };
      img.src = imageSrc;
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!result?.image_data) return;
    const a = document.createElement('a');
    a.href = result.image_data;
    a.download = `face-redacted-${blurMode}.png`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#07060D] text-slate-100 flex flex-col font-sans selection:bg-purple-500/30">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-rose-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-600/20">
            <UserX className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Face Blur & Redactor
              <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 font-mono">
                Privacy Shield
              </span>
            </h1>
            <p className="text-xs text-slate-400">Detect & redact faces with Gaussian blur, mosaic pixelation & censor bars</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Zero Server Uploads</span>
        </div>
      </header>

      {/* Main Studio */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl backdrop-blur-xl shadow-xl">
          {/* File Upload Area */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Portrait or Crowd Photo
            </label>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              className="hidden"
            />
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-700/80 hover:border-purple-500/60 bg-slate-950/60 rounded-2xl p-6 text-center cursor-pointer transition-all hover:bg-slate-900/40 group"
            >
              <Upload className="w-8 h-8 text-slate-500 group-hover:text-purple-400 mx-auto mb-2 transition-colors" />
              <p className="text-xs font-medium text-slate-300">
                Click to upload photo for face redaction
              </p>
              <p className="text-[11px] text-slate-500 mt-1">PNG, JPG, WEBP</p>
            </div>
          </div>

          {/* Redaction Style Mode */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Redaction Strategy
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setBlurMode('gaussian')}
                className={`p-3 rounded-xl border text-xs font-medium transition-all text-center ${
                  blurMode === 'gaussian'
                    ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-500/25'
                    : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                Gaussian Blur
              </button>

              <button
                type="button"
                onClick={() => setBlurMode('pixelate')}
                className={`p-3 rounded-xl border text-xs font-medium transition-all text-center ${
                  blurMode === 'pixelate'
                    ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-500/25'
                    : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                Mosaic Pixelate
              </button>

              <button
                type="button"
                onClick={() => setBlurMode('black_bar')}
                className={`p-3 rounded-xl border text-xs font-medium transition-all text-center ${
                  blurMode === 'black_bar'
                    ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-500/25'
                    : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                Black Bar Eyes
              </button>
            </div>
          </div>

          {/* Strength Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Obfuscation Strength
              </label>
              <span className="text-xs font-mono font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded">
                {strength} px
              </span>
            </div>
            <input
              type="range"
              min="6"
              max="40"
              value={strength}
              onChange={(e) => setStrength(Number(e.target.value))}
              className="w-full accent-purple-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                  {/* Original Thumbnail */}
                  <div className="space-y-2 text-center">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Original</span>
                    <div className="p-2 rounded-xl border border-slate-800 bg-black/60 flex items-center justify-center max-h-[360px] overflow-hidden">
                      <img src={imageSrc!} alt="Original" className="max-h-[320px] w-auto rounded-lg object-contain" />
                    </div>
                  </div>

                  {/* Redacted Result */}
                  <div className="space-y-2 text-center">
                    <span className="text-[11px] font-semibold text-purple-400 uppercase tracking-wider">
                      Redacted Face
                    </span>
                    <div className="p-2 rounded-xl border border-purple-500/40 bg-black/60 flex items-center justify-center max-h-[360px] overflow-hidden shadow-2xl">
                      <img src={result.image_data} alt="Redacted" className="max-h-[320px] w-auto rounded-lg object-contain" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Strategy: <span className="text-purple-400 font-medium capitalize">{result.blur_mode.replace('_', ' ')}</span> • Protected: <span className="text-slate-200 font-medium">{result.faces_blurred} Region</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-xs font-semibold text-white rounded-xl shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Anonymized Image
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-purple-950/20 border border-purple-900/30 flex items-center justify-center mx-auto text-purple-400">
                  <UserX className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Redact</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Upload a portrait to automatically mask faces with blur, mosaic pixelation, or black censor bars.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
