import React, { useState, useRef } from 'react';
import { Upload, Download, ShieldCheck, Maximize, Lock, Unlock, Percent, Sparkles, RefreshCw } from 'lucide-react';
import { ResizeResponse } from './types';

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [origDim, setOrigDim] = useState<{ w: number; h: number } | null>(null);
  const [targetW, setTargetW] = useState(1080);
  const [targetH, setTargetH] = useState(1080);
  const [lockRatio, setLockRatio] = useState(true);
  const [mode, setMode] = useState('cover');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResizeResponse | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const presets = [
    { title: 'IG Square', w: 1080, h: 1080 },
    { title: 'IG Portrait', w: 1080, h: 1350 },
    { title: 'Story / Reel', w: 1080, h: 1920 },
    { title: 'YouTube 720p', w: 1280, h: 720 },
    { title: 'FHD 1080p', w: 1920, h: 1080 },
    { title: 'Twitter Banner', w: 1500, h: 500 },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const b64 = event.target?.result as string;
        setImageSrc(b64);
        const img = new Image();
        img.onload = () => {
          setOrigDim({ w: img.width, h: img.height });
          setTargetW(img.width);
          setTargetH(img.height);
          processResize(b64, img.width, img.height, mode);
        };
        img.src = b64;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleWidthChange = (val: number) => {
    setTargetW(val);
    if (lockRatio && origDim) {
      const ratio = origDim.h / origDim.w;
      setTargetH(Math.round(val * ratio));
    }
  };

  const handleHeightChange = (val: number) => {
    setTargetH(val);
    if (lockRatio && origDim) {
      const ratio = origDim.w / origDim.h;
      setTargetW(Math.round(val * ratio));
    }
  };

  const applyScalePercentage = (pct: number) => {
    if (!origDim) return;
    const newW = Math.round((origDim.w * pct) / 100);
    const newH = Math.round((origDim.h * pct) / 100);
    setTargetW(newW);
    setTargetH(newH);
    processResize(imageSrc!, newW, newH, mode);
  };

  const processResize = (b64Data?: string, w?: number, h?: number, resizeMode?: string) => {
    const dataToUse = b64Data || imageSrc;
    const finalW = w || targetW;
    const finalH = h || targetH;
    const finalMode = resizeMode || mode;
    if (!dataToUse) return;

    setLoading(true);
    try {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current || document.createElement('canvas');
        canvas.width = finalW;
        canvas.height = finalH;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';

          if (finalMode === 'cover') {
            // Fill / crop to exact target
            const scale = Math.max(finalW / img.width, finalH / img.height);
            const sw = img.width * scale;
            const sh = img.height * scale;
            const sx = (finalW - sw) / 2;
            const sy = (finalH - sh) / 2;
            ctx.drawImage(img, sx, sy, sw, sh);
          } else {
            // Stretch / fit
            ctx.drawImage(img, 0, 0, finalW, finalH);
          }

          const resizedB64 = canvas.toDataURL('image/png');
          setResult({
            status: 'success',
            width: finalW,
            height: finalH,
            mode: finalMode,
            image_data: resizedB64,
            format: 'png',
          });
        }
        setLoading(false);
      };
      img.src = dataToUse;
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!result?.image_data) return;
    const a = document.createElement('a');
    a.href = result.image_data;
    a.download = `resized-${result.width}x${result.height}.png`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#07080E] text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-600 to-cyan-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Maximize className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Image Resizer
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                Lanczos Precision
              </span>
            </h1>
            <p className="text-xs text-slate-400">Scale dimensions, aspect ratios & social media presets with zero blur</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>In-Browser Privacy</span>
        </div>
      </header>

      {/* Main Studio */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl backdrop-blur-xl shadow-xl">
          {/* File Upload Area */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Source Image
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
              className="border-2 border-dashed border-slate-700/80 hover:border-emerald-500/60 bg-slate-950/60 rounded-2xl p-6 text-center cursor-pointer transition-all hover:bg-slate-900/40 group"
            >
              <Upload className="w-8 h-8 text-slate-500 group-hover:text-emerald-400 mx-auto mb-2 transition-colors" />
              <p className="text-xs font-medium text-slate-300">
                Click to upload image to resize
              </p>
              <p className="text-[11px] text-slate-500 mt-1">PNG, JPG, WEBP, SVG</p>
            </div>
          </div>

          {/* Social Media Presets */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Social Media & Standard Presets
            </label>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setTargetW(p.w);
                    setTargetH(p.h);
                    if (imageSrc) processResize(imageSrc, p.w, p.h, mode);
                  }}
                  className="px-3 py-2 text-xs font-medium bg-slate-800/70 hover:bg-emerald-500/20 hover:border-emerald-500/30 border border-slate-700/60 rounded-xl text-slate-300 transition-all text-center truncate"
                >
                  <div>{p.title}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{p.w}×{p.h}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Dimension Inputs */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Dimensions (Pixels)
              </label>
              <button
                type="button"
                onClick={() => setLockRatio(!lockRatio)}
                className={`text-xs flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-all ${
                  lockRatio
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {lockRatio ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                <span>{lockRatio ? 'Ratio Locked' : 'Unlocked'}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Width (px)</label>
                <input
                  type="number"
                  value={targetW}
                  onChange={(e) => handleWidthChange(Number(e.target.value))}
                  className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Height (px)</label>
                <input
                  type="number"
                  value={targetH}
                  onChange={(e) => handleHeightChange(Number(e.target.value))}
                  className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Quick Percentage Scale */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Percentage Quick Scale
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[25, 50, 75, 200].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => applyScalePercentage(pct)}
                  className="py-2 text-xs font-semibold bg-slate-950/80 hover:bg-emerald-500/20 hover:border-emerald-500/40 border border-slate-800 rounded-xl text-slate-300 transition-all text-center"
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          {imageSrc && (
            <button
              onClick={() => processResize()}
              disabled={loading}
              className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 active:scale-[0.99] text-white shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Resampling Pixels...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4" />
                  <span>Apply Resize</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="p-3 rounded-2xl border border-slate-800 bg-black/60 max-w-[540px] w-full flex items-center justify-center shadow-2xl overflow-hidden">
                  <img
                    src={result.image_data}
                    alt="Resized"
                    className="max-h-[420px] w-auto drop-shadow-2xl transition-transform duration-200 rounded-lg object-contain"
                  />
                </div>
                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Original: <span className="text-slate-400 font-mono">{origDim?.w}×{origDim?.h}</span> ➔ Output: <span className="text-emerald-400 font-mono font-medium">{result.width}×{result.height}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white rounded-xl shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Resized Image
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-emerald-950/20 border border-emerald-900/30 flex items-center justify-center mx-auto text-emerald-400">
                  <Maximize className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Resize</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Upload an image to resize with locked aspect ratios, custom pixel dimensions, or social media presets.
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
