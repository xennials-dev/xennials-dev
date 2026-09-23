import React, { useState, useRef } from 'react';
import { Upload, Download, ShieldCheck, Contrast, Sparkles, RefreshCw, Eye } from 'lucide-react';
import { InvertResponse } from './types';

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [mode, setMode] = useState('rgb_negative');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<InvertResponse | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const b64 = event.target?.result as string;
        setImageSrc(b64);
        processInvert(b64, mode);
      };
      reader.readAsDataURL(file);
    }
  };

  const processInvert = async (b64Data?: string, currentMode?: string) => {
    const dataToUse = b64Data || imageSrc;
    const activeMode = currentMode || mode;
    if (!dataToUse) return;

    setLoading(true);
    try {
      // Instant Client-side Canvas Inversion
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current || document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const d = imgData.data;
          for (let i = 0; i < d.length; i += 4) {
            if (activeMode === 'solarize') {
              d[i] = d[i] > 128 ? 255 - d[i] : d[i];
              d[i + 1] = d[i + 1] > 128 ? 255 - d[i + 1] : d[i + 1];
              d[i + 2] = d[i + 2] > 128 ? 255 - d[i + 2] : d[i + 2];
            } else {
              d[i] = 255 - d[i];         // R
              d[i + 1] = 255 - d[i + 1]; // G
              d[i + 2] = 255 - d[i + 2]; // B
            }
          }
          ctx.putImageData(imgData, 0, 0);
          const invertedB64 = canvas.toDataURL('image/png');
          setResult({
            status: 'success',
            mode: activeMode,
            width: img.width,
            height: img.height,
            image_data: invertedB64,
            format: 'png',
          });
        }
      };
      img.src = dataToUse;
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!result?.image_data) return;
    const a = document.createElement('a');
    a.href = result.image_data;
    a.download = `inverted-image-${mode}.png`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#06080E] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Contrast className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Image Invert
              <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                Darkroom Lab
              </span>
            </h1>
            <p className="text-xs text-slate-400">Invert colors, solarize & generate photo negatives in-browser</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>100% Client-Side Privacy</span>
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
              className="border-2 border-dashed border-slate-700/80 hover:border-cyan-500/60 bg-slate-950/60 rounded-2xl p-6 text-center cursor-pointer transition-all hover:bg-slate-900/40 group"
            >
              <Upload className="w-8 h-8 text-slate-500 group-hover:text-cyan-400 mx-auto mb-2 transition-colors" />
              <p className="text-xs font-medium text-slate-300">
                Click to upload or drag & drop image
              </p>
              <p className="text-[11px] text-slate-500 mt-1">PNG, JPG, WEBP up to 25MB</p>
            </div>
          </div>

          {/* Inversion Modes */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Inversion Algorithm
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setMode('rgb_negative');
                  if (imageSrc) processInvert(imageSrc, 'rgb_negative');
                }}
                className={`p-3 rounded-xl border text-xs font-medium transition-all text-left ${
                  mode === 'rgb_negative'
                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-md'
                    : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-semibold text-white mb-0.5">Full RGB Negative</div>
                <div className="text-[11px] text-slate-400">Classic film negative (255 - RGB)</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('solarize');
                  if (imageSrc) processInvert(imageSrc, 'solarize');
                }}
                className={`p-3 rounded-xl border text-xs font-medium transition-all text-left ${
                  mode === 'solarize'
                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-md'
                    : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-semibold text-white mb-0.5">Solarize Sabatier</div>
                <div className="text-[11px] text-slate-400">Invert tones above 50% threshold</div>
              </button>
            </div>
          </div>

          {imageSrc && (
            <button
              onClick={() => processInvert()}
              disabled={loading}
              className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-600 hover:to-indigo-700 active:scale-[0.99] text-white shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Inverting Pixels...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4" />
                  <span>Re-Invert Image</span>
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                  {/* Original Thumbnail */}
                  <div className="space-y-2 text-center">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Original</span>
                    <div className="p-2 rounded-xl border border-slate-800 bg-black/60 flex items-center justify-center max-h-[360px] overflow-hidden">
                      <img src={imageSrc!} alt="Original" className="max-h-[320px] w-auto rounded-lg object-contain" />
                    </div>
                  </div>

                  {/* Inverted Result */}
                  <div className="space-y-2 text-center">
                    <span className="text-[11px] font-semibold text-cyan-400 uppercase tracking-wider">Inverted Negative</span>
                    <div className="p-2 rounded-xl border border-cyan-500/40 bg-black/60 flex items-center justify-center max-h-[360px] overflow-hidden shadow-lg shadow-cyan-500/10">
                      <img src={result.image_data} alt="Inverted" className="max-h-[320px] w-auto rounded-lg object-contain" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Mode: <span className="text-cyan-400 font-medium uppercase">{result.mode}</span> • Dimension: <span className="text-slate-200 font-mono font-medium">{result.width}×{result.height}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-xl border border-cyan-500/40 shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5 text-cyan-400" />
                    Download Inverted PNG
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-cyan-950/20 border border-cyan-900/30 flex items-center justify-center mx-auto text-cyan-400">
                  <Contrast className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">No Image Loaded</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Upload any photo or graphic to instantly invert colors and preview negative transformations.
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
