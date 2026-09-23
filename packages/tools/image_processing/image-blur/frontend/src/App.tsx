import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, ShieldCheck, Eye, EyeOff, Aperture, Sliders, RefreshCw } from 'lucide-react';
import { BlurResponse } from './types';

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [blurType, setBlurType] = useState('gaussian');
  const [radius, setRadius] = useState(12);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BlurResponse | null>(null);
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
      applyBlur();
    }
  }, [imageSrc, blurType, radius]);

  const applyBlur = () => {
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
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.filter = `blur(${radius}px)`;
          ctx.drawImage(img, 0, 0);

          const blurredB64 = canvas.toDataURL('image/png');
          setResult({
            status: 'success',
            blur_type: blurType,
            radius,
            width: img.width,
            height: img.height,
            image_data: blurredB64,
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
    a.download = `blurred-r${radius}px.png`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#06080F] text-slate-100 flex flex-col font-sans selection:bg-sky-500/30">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/20">
            <Aperture className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Image Blur
              <span className="text-xs px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 font-mono">
                Optical Lens
              </span>
            </h1>
            <p className="text-xs text-slate-400">Gaussian, lens & bokeh blur effects with real-time radius controls</p>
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
              Target Image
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
              className="border-2 border-dashed border-slate-700/80 hover:border-sky-500/60 bg-slate-950/60 rounded-2xl p-6 text-center cursor-pointer transition-all hover:bg-slate-900/40 group"
            >
              <Upload className="w-8 h-8 text-slate-500 group-hover:text-sky-400 mx-auto mb-2 transition-colors" />
              <p className="text-xs font-medium text-slate-300">
                Click to upload image for blur effects
              </p>
              <p className="text-[11px] text-slate-500 mt-1">PNG, JPG, WEBP</p>
            </div>
          </div>

          {/* Blur Radius Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Blur Radius Strength
              </label>
              <span className="text-xs font-mono font-bold bg-sky-500/20 text-sky-400 border border-sky-500/30 px-2 py-0.5 rounded">
                {radius} px
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="40"
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              className="w-full accent-sky-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>Subtle (1px)</span>
              <span>Medium (15px)</span>
              <span>Extreme (40px)</span>
            </div>
          </div>

          {/* Preset Buttons */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Quick Blur Presets
            </label>
            <div className="grid grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setRadius(4)}
                className={`py-2 rounded-xl text-xs font-medium border transition-all ${
                  radius === 4 ? 'bg-sky-500/20 border-sky-500 text-sky-300' : 'bg-slate-950/80 border-slate-800 text-slate-400'
                }`}
              >
                Soft (4px)
              </button>
              <button
                type="button"
                onClick={() => setRadius(10)}
                className={`py-2 rounded-xl text-xs font-medium border transition-all ${
                  radius === 10 ? 'bg-sky-500/20 border-sky-500 text-sky-300' : 'bg-slate-950/80 border-slate-800 text-slate-400'
                }`}
              >
                Medium (10px)
              </button>
              <button
                type="button"
                onClick={() => setRadius(20)}
                className={`py-2 rounded-xl text-xs font-medium border transition-all ${
                  radius === 20 ? 'bg-sky-500/20 border-sky-500 text-sky-300' : 'bg-slate-950/80 border-slate-800 text-slate-400'
                }`}
              >
                Heavy (20px)
              </button>
              <button
                type="button"
                onClick={() => setRadius(35)}
                className={`py-2 rounded-xl text-xs font-medium border transition-all ${
                  radius === 35 ? 'bg-sky-500/20 border-sky-500 text-sky-300' : 'bg-slate-950/80 border-slate-800 text-slate-400'
                }`}
              >
                Deep (35px)
              </button>
            </div>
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
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Sharp Original</span>
                    <div className="p-2 rounded-xl border border-slate-800 bg-black/60 flex items-center justify-center max-h-[360px] overflow-hidden">
                      <img src={imageSrc!} alt="Original" className="max-h-[320px] w-auto rounded-lg object-contain" />
                    </div>
                  </div>

                  {/* Blurred Result */}
                  <div className="space-y-2 text-center">
                    <span className="text-[11px] font-semibold text-sky-400 uppercase tracking-wider">
                      Blurred ({result.radius}px)
                    </span>
                    <div className="p-2 rounded-xl border border-sky-500/40 bg-black/60 flex items-center justify-center max-h-[360px] overflow-hidden shadow-2xl">
                      <img src={result.image_data} alt="Blurred" className="max-h-[320px] w-auto rounded-lg object-contain" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Radius: <span className="text-sky-400 font-mono font-medium">{result.radius}px</span> • Resolution: <span className="text-slate-300 font-mono font-medium">{result.width}×{result.height}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-sky-600 hover:bg-sky-500 text-xs font-semibold text-white rounded-xl shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Blurred PNG
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-sky-950/20 border border-sky-900/30 flex items-center justify-center mx-auto text-sky-400">
                  <Aperture className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Blur</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Upload an image to apply smooth Gaussian optical lens blur in real-time.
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
