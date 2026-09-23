import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, ShieldCheck, Palette, Sun, Sliders, RefreshCw, Eye } from 'lucide-react';
import { HslResponse } from './types';

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [hue, setHue] = useState(0);
  const [saturation, setSaturation] = useState(100);
  const [lightness, setLightness] = useState(100);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HslResponse | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const presets = [
    { title: 'Normal', h: 0, s: 100, l: 100 },
    { title: 'Golden Hour', h: 25, s: 130, l: 105 },
    { title: 'Cyber Teal', h: 180, s: 140, l: 95 },
    { title: 'Punchy Vivid', h: 0, s: 170, l: 105 },
    { title: 'Muted Film', h: 0, s: 65, l: 95 },
    { title: 'Zero Sat B&W', h: 0, s: 0, l: 100 },
  ];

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
      applyHsl();
    }
  }, [imageSrc, hue, saturation, lightness]);

  const applyHsl = () => {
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
          ctx.filter = `hue-rotate(${hue}deg) saturate(${saturation}%) brightness(${lightness}%)`;
          ctx.drawImage(img, 0, 0);

          const hslB64 = canvas.toDataURL('image/png');
          setResult({
            status: 'success',
            hue,
            saturation,
            lightness,
            width: img.width,
            height: img.height,
            image_data: hslB64,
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
    a.download = `graded-h${hue}-s${saturation}-l${lightness}.png`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#07080E] text-slate-100 flex flex-col font-sans selection:bg-amber-500/30">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Palette className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Image HSL Adjuster
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">
                Color Grading
              </span>
            </h1>
            <p className="text-xs text-slate-400">Hue rotation, saturation enhancement & luminance curve balancing</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Real-time In-Browser</span>
        </div>
      </header>

      {/* Main Studio */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl backdrop-blur-xl shadow-xl">
          {/* File Upload Area */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Source Photograph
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
              className="border-2 border-dashed border-slate-700/80 hover:border-amber-500/60 bg-slate-950/60 rounded-2xl p-6 text-center cursor-pointer transition-all hover:bg-slate-900/40 group"
            >
              <Upload className="w-8 h-8 text-slate-500 group-hover:text-amber-400 mx-auto mb-2 transition-colors" />
              <p className="text-xs font-medium text-slate-300">
                Click to upload image for color grading
              </p>
              <p className="text-[11px] text-slate-500 mt-1">PNG, JPG, WEBP, TIFF</p>
            </div>
          </div>

          {/* Quick Grading Presets */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Grading Presets
            </label>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setHue(p.h);
                    setSaturation(p.s);
                    setLightness(p.l);
                  }}
                  className="px-3 py-2 text-xs font-medium bg-slate-800/70 hover:bg-amber-500/20 hover:border-amber-500/30 border border-slate-700/60 rounded-xl text-slate-300 transition-all text-center truncate"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          {/* Sliders Group */}
          <div className="space-y-4">
            {/* Hue */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold text-slate-300">Hue Rotation</label>
                <span className="text-xs font-mono font-bold text-amber-400">{hue}°</span>
              </div>
              <input
                type="range"
                min="-180"
                max="180"
                value={hue}
                onChange={(e) => setHue(Number(e.target.value))}
                className="w-full accent-amber-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Saturation */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold text-slate-300">Saturation</label>
                <span className="text-xs font-mono font-bold text-rose-400">{saturation}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="250"
                value={saturation}
                onChange={(e) => setSaturation(Number(e.target.value))}
                className="w-full accent-rose-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Lightness / Brightness */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold text-slate-300">Lightness / Brightness</label>
                <span className="text-xs font-mono font-bold text-sky-400">{lightness}%</span>
              </div>
              <input
                type="range"
                min="20"
                max="200"
                value={lightness}
                onChange={(e) => setLightness(Number(e.target.value))}
                className="w-full accent-sky-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setHue(0);
              setSaturation(100);
              setLightness(100);
            }}
            className="w-full py-2.5 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-950/80 text-slate-400 hover:text-white text-xs font-medium transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset All Values to Neutral</span>
          </button>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                  {/* Original */}
                  <div className="space-y-2 text-center">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Neutral Source</span>
                    <div className="p-2 rounded-xl border border-slate-800 bg-black/60 flex items-center justify-center max-h-[360px] overflow-hidden">
                      <img src={imageSrc!} alt="Source" className="max-h-[320px] w-auto rounded-lg object-contain" />
                    </div>
                  </div>

                  {/* Color Graded Result */}
                  <div className="space-y-2 text-center">
                    <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider">
                      Color Graded
                    </span>
                    <div className="p-2 rounded-xl border border-amber-500/40 bg-black/60 flex items-center justify-center max-h-[360px] overflow-hidden shadow-2xl">
                      <img src={result.image_data} alt="Graded" className="max-h-[320px] w-auto rounded-lg object-contain" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Hue: <span className="text-amber-400 font-mono">{result.hue}°</span> • Sat: <span className="text-rose-400 font-mono">{result.saturation}%</span> • Bright: <span className="text-sky-400 font-mono">{result.lightness}%</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-xs font-semibold text-white rounded-xl shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Graded PNG
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-amber-950/20 border border-amber-900/30 flex items-center justify-center mx-auto text-amber-400">
                  <Palette className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Color Grading Suite</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Upload an image to manipulate Hue angle, Saturation intensity, and Lightness curves in real-time.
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
