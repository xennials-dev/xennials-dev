import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, ShieldCheck, Sliders, Sparkles, Binary, Check } from 'lucide-react';
import { ThresholdResponse } from './types';

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [threshold, setThreshold] = useState(128);
  const [dither, setDither] = useState(false);
  const [invert, setInvert] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ThresholdResponse | null>(null);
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
      processThreshold();
    }
  }, [imageSrc, threshold, dither, invert]);

  const processThreshold = () => {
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
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const d = imgData.data;
          const w = canvas.width;
          const h = canvas.height;

          // Convert to grayscale first
          const grayArr = new Float32Array(w * h);
          for (let i = 0, j = 0; i < d.length; i += 4, j++) {
            grayArr[j] = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
          }

          if (dither) {
            // Floyd-Steinberg error diffusion
            for (let y = 0; y < h; y++) {
              for (let x = 0; x < w; x++) {
                const idx = y * w + x;
                const oldVal = grayArr[idx];
                const newVal = oldVal > threshold ? 255 : 0;
                grayArr[idx] = newVal;
                const err = oldVal - newVal;

                if (x + 1 < w) grayArr[idx + 1] += (err * 7) / 16;
                if (x - 1 >= 0 && y + 1 < h) grayArr[(y + 1) * w + (x - 1)] += (err * 3) / 16;
                if (y + 1 < h) grayArr[(y + 1) * w + x] += (err * 5) / 16;
                if (x + 1 < w && y + 1 < h) grayArr[(y + 1) * w + (x + 1)] += (err * 1) / 16;
              }
            }
          }

          // Write back pure binary pixels
          for (let i = 0, j = 0; i < d.length; i += 4, j++) {
            let val = dither ? grayArr[j] : (grayArr[j] > threshold ? 255 : 0);
            if (invert) val = 255 - val;

            d[i] = val;
            d[i + 1] = val;
            d[i + 2] = val;
          }

          ctx.putImageData(imgData, 0, 0);
          const bwB64 = canvas.toDataURL('image/png');
          setResult({
            status: 'success',
            threshold,
            dither,
            width: img.width,
            height: img.height,
            image_data: bwB64,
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
    a.download = `pure-bw-threshold-${threshold}.png`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#040404] text-slate-100 flex flex-col font-sans selection:bg-white selection:text-black">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-black/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-white to-zinc-400 text-black flex items-center justify-center shadow-lg font-bold">
            <Binary className="w-5 h-5 text-black" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Image Black & White
              <span className="text-xs px-2 py-0.5 rounded-full bg-white text-black font-bold font-mono">
                1-Bit Pure Binary
              </span>
            </h1>
            <p className="text-xs text-slate-400">Pure thresholding & Floyd-Steinberg dithering for stencils & vinyl cuts</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs bg-white/10 text-white border border-white/20 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Real-time In-Browser</span>
        </div>
      </header>

      {/* Main Studio */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6 bg-zinc-950/80 border border-zinc-800 p-6 rounded-2xl backdrop-blur-xl shadow-xl">
          {/* File Upload Area */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Source Photograph or Lineart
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
              className="border-2 border-dashed border-zinc-800 hover:border-white bg-black/60 rounded-2xl p-6 text-center cursor-pointer transition-all hover:bg-zinc-900/40 group"
            >
              <Upload className="w-8 h-8 text-zinc-500 group-hover:text-white mx-auto mb-2 transition-colors" />
              <p className="text-xs font-medium text-slate-300">
                Click to upload image for 1-bit thresholding
              </p>
              <p className="text-[11px] text-zinc-500 mt-1">PNG, JPG, SVG, WEBP</p>
            </div>
          </div>

          {/* Interactive Threshold Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Binarization Threshold
              </label>
              <span className="text-xs font-mono font-bold bg-white text-black px-2 py-0.5 rounded">
                {threshold} / 255
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="254"
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full accent-white bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-zinc-500 mt-1 font-mono">
              <span>Darker (More Black)</span>
              <span>Lighter (More White)</span>
            </div>
          </div>

          {/* Dithering & Inversion Toggles */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <label className="flex items-center gap-2 cursor-pointer bg-black border border-zinc-800 px-3 py-3 rounded-xl hover:border-zinc-700 transition-all">
              <input
                type="checkbox"
                checked={dither}
                onChange={(e) => setDither(e.target.checked)}
                className="rounded border-zinc-700 text-white focus:ring-white"
              />
              <span className="text-xs text-slate-200 font-medium">Floyd-Steinberg Dither</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer bg-black border border-zinc-800 px-3 py-3 rounded-xl hover:border-zinc-700 transition-all">
              <input
                type="checkbox"
                checked={invert}
                onChange={(e) => setInvert(e.target.checked)}
                className="rounded border-zinc-700 text-white focus:ring-white"
              />
              <span className="text-xs text-slate-200 font-medium">Invert B&W Stencil</span>
            </label>
          </div>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-zinc-950/80 border border-zinc-800 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                  {/* Original Thumbnail */}
                  <div className="space-y-2 text-center">
                    <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">Source</span>
                    <div className="p-2 rounded-xl border border-zinc-800 bg-black flex items-center justify-center max-h-[360px] overflow-hidden">
                      <img src={imageSrc!} alt="Source" className="max-h-[320px] w-auto rounded-lg object-contain" />
                    </div>
                  </div>

                  {/* 1-Bit Binary Pure B&W Result */}
                  <div className="space-y-2 text-center">
                    <span className="text-[11px] font-semibold text-white uppercase tracking-wider">1-Bit Pure B&W</span>
                    <div className="p-2 rounded-xl border border-white bg-black flex items-center justify-center max-h-[360px] overflow-hidden shadow-2xl">
                      <img src={result.image_data} alt="Pure B&W" className="max-h-[320px] w-auto rounded-lg object-contain" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full justify-between border-t border-zinc-800 pt-4 px-2">
                  <div className="text-xs text-zinc-400">
                    Threshold: <span className="text-white font-mono font-medium">{result.threshold}</span> • Dither: <span className="text-white font-medium">{result.dither ? 'ON' : 'OFF'}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-zinc-200 text-xs font-bold text-black rounded-xl shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download 1-Bit PNG
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-white">
                  <Binary className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready for 1-Bit Binarization</h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Upload an image to threshold it into razor-sharp, zero-gray binary black and white.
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
