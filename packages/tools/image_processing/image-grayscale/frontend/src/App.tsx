import React, { useState, useRef } from 'react';
import { Upload, Download, ShieldCheck, Sparkles, RefreshCw, SunMedium, Camera } from 'lucide-react';
import { GrayscaleResponse } from './types';

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [preset, setPreset] = useState('standard');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GrayscaleResponse | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const presets = [
    { id: 'standard', name: 'Rec.709 Natural', desc: 'Standard HDTV Luminance conversion' },
    { id: 'noir', name: 'Film Noir High-Contrast', desc: 'Deep crushed blacks & punchy highlights' },
    { id: 'silver', name: 'Silver Gelatin Fine Art', desc: 'Silvery tones with gentle highlights' },
    { id: 'sepia', name: 'Warm Vintage Sepia', desc: 'Golden historical darkroom tinting' },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const b64 = event.target?.result as string;
        setImageSrc(b64);
        processGrayscale(b64, preset);
      };
      reader.readAsDataURL(file);
    }
  };

  const processGrayscale = (b64Data?: string, selectedPreset?: string) => {
    const dataToUse = b64Data || imageSrc;
    const activePreset = selectedPreset || preset;
    if (!dataToUse) return;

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
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const d = imgData.data;

          for (let i = 0; i < d.length; i += 4) {
            let r = d[i];
            let g = d[i + 1];
            let b = d[i + 2];

            // Standard ITU-R BT.709 Luma Formula
            let gray = 0.2126 * r + 0.7152 * g + 0.0722 * b;

            if (activePreset === 'noir') {
              // High contrast curve
              gray = gray < 128 ? (gray * gray) / 128 : 255 - ((255 - gray) * (255 - gray)) / 128;
              d[i] = gray;
              d[i + 1] = gray;
              d[i + 2] = gray;
            } else if (activePreset === 'silver') {
              gray = Math.min(255, gray * 1.08);
              d[i] = gray;
              d[i + 1] = gray;
              d[i + 2] = gray * 1.04;
            } else if (activePreset === 'sepia') {
              d[i] = Math.min(255, gray * 1.08 + 20);
              d[i + 1] = Math.min(255, gray * 0.95 + 10);
              d[i + 2] = Math.max(0, gray * 0.8 - 10);
            } else {
              d[i] = gray;
              d[i + 1] = gray;
              d[i + 2] = gray;
            }
          }

          ctx.putImageData(imgData, 0, 0);
          const grayB64 = canvas.toDataURL('image/png');
          setResult({
            status: 'success',
            preset: activePreset,
            width: img.width,
            height: img.height,
            image_data: grayB64,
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
    a.download = `grayscale-${preset}.png`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#070709] text-slate-100 flex flex-col font-sans selection:bg-slate-700/50">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-400 via-zinc-600 to-stone-800 flex items-center justify-center shadow-lg shadow-zinc-500/20">
            <Camera className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Image Grayscale
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 font-mono">
                Fine Art Studio
              </span>
            </h1>
            <p className="text-xs text-slate-400">Convert color photography to monochrome & silver gelatin prints</p>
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
              Select Photography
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
              className="border-2 border-dashed border-slate-700/80 hover:border-slate-400 bg-slate-950/60 rounded-2xl p-6 text-center cursor-pointer transition-all hover:bg-slate-900/40 group"
            >
              <Upload className="w-8 h-8 text-slate-500 group-hover:text-slate-300 mx-auto mb-2 transition-colors" />
              <p className="text-xs font-medium text-slate-300">
                Click to upload or drag & drop photograph
              </p>
              <p className="text-[11px] text-slate-500 mt-1">PNG, JPG, WEBP, TIFF</p>
            </div>
          </div>

          {/* Grayscale Presets */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Monochrome Tonal Profiles
            </label>
            <div className="grid grid-cols-1 gap-2.5">
              {presets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPreset(p.id);
                    if (imageSrc) processGrayscale(imageSrc, p.id);
                  }}
                  className={`p-3.5 rounded-xl border text-xs font-medium transition-all text-left flex items-center justify-between ${
                    preset === p.id
                      ? 'bg-slate-800/90 border-slate-400 text-white shadow-md'
                      : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="font-semibold text-slate-200">{p.name}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{p.desc}</div>
                  </div>
                  {preset === p.id && (
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-300 shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {imageSrc && (
            <button
              onClick={() => processGrayscale()}
              disabled={loading}
              className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-slate-700 via-zinc-600 to-slate-800 hover:from-slate-600 hover:to-slate-700 active:scale-[0.99] text-white shadow-lg shadow-black/40 flex items-center justify-center gap-2 transition-all disabled:opacity-60 border border-slate-600/50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processing Grayscale Curves...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4" />
                  <span>Re-Apply Profile</span>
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
                  {/* Color Original */}
                  <div className="space-y-2 text-center">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Color Original</span>
                    <div className="p-2 rounded-xl border border-slate-800 bg-black/60 flex items-center justify-center max-h-[360px] overflow-hidden">
                      <img src={imageSrc!} alt="Original" className="max-h-[320px] w-auto rounded-lg object-contain" />
                    </div>
                  </div>

                  {/* Grayscale Render */}
                  <div className="space-y-2 text-center">
                    <span className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">Grayscale Print</span>
                    <div className="p-2 rounded-xl border border-slate-600/60 bg-black/60 flex items-center justify-center max-h-[360px] overflow-hidden shadow-2xl">
                      <img src={result.image_data} alt="Grayscale" className="max-h-[320px] w-auto rounded-lg object-contain" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Profile: <span className="text-slate-200 font-medium uppercase">{result.preset}</span> • Dimensions: <span className="text-slate-300 font-mono font-medium">{result.width}×{result.height}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-xl border border-slate-600 shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-300" />
                    Download Grayscale PNG
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center mx-auto text-slate-400">
                  <Camera className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Darkroom Enlarger Ready</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Upload any photograph to convert to monochrome using calibrated luminance algorithms.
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
