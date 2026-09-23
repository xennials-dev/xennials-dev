import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, ShieldCheck, FlipHorizontal, FlipVertical, RotateCw, RotateCcw, RefreshCw, Scissors } from 'lucide-react';
import { FlipResponse } from './types';

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FlipResponse | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const b64 = event.target?.result as string;
        setImageSrc(b64);
        setFlipH(false);
        setFlipV(false);
        setRotation(0);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (imageSrc) {
      applyTransformations();
    }
  }, [imageSrc, flipH, flipV, rotation]);

  const applyTransformations = () => {
    if (!imageSrc) return;
    setLoading(true);
    try {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current || document.createElement('canvas');
        const rad = (rotation * Math.PI) / 180;
        const isSwap = rotation % 180 !== 0;

        canvas.width = isSwap ? img.height : img.width;
        canvas.height = isSwap ? img.width : img.height;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          // Translate to center for rotation and scaling
          ctx.translate(canvas.width / 2, canvas.height / 2);
          ctx.rotate(rad);
          ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
          ctx.drawImage(img, -img.width / 2, -img.height / 2);
          ctx.restore();

          const transformedB64 = canvas.toDataURL('image/png');
          setResult({
            status: 'success',
            flip_h: flipH,
            flip_v: flipV,
            rotate_deg: rotation,
            width: canvas.width,
            height: canvas.height,
            image_data: transformedB64,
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
    a.download = `flipped-rot${rotation}-h${flipH ? '1' : '0'}-v${flipV ? '1' : '0'}.png`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#07090F] text-slate-100 flex flex-col font-sans selection:bg-blue-500/30">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-600/20">
            <FlipHorizontal className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Image Flip & Rotate
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono">
                Lossless Matrix
              </span>
            </h1>
            <p className="text-xs text-slate-400">Horizontal mirror reflection & vertical transpose studio</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Instant In-Browser</span>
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
              className="border-2 border-dashed border-slate-700/80 hover:border-blue-500/60 bg-slate-950/60 rounded-2xl p-6 text-center cursor-pointer transition-all hover:bg-slate-900/40 group"
            >
              <Upload className="w-8 h-8 text-slate-500 group-hover:text-blue-400 mx-auto mb-2 transition-colors" />
              <p className="text-xs font-medium text-slate-300">
                Click to upload image for flipping
              </p>
              <p className="text-[11px] text-slate-500 mt-1">PNG, JPG, WEBP up to 50MB</p>
            </div>
          </div>

          {/* Quick Action Matrix */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Flip & Rotation Operations
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFlipH(!flipH)}
                className={`p-3.5 rounded-xl border text-xs font-medium transition-all flex items-center justify-center gap-2 ${
                  flipH
                    ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-500/25'
                    : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <FlipHorizontal className="w-4 h-4" />
                <span>Flip Horizontal</span>
              </button>

              <button
                type="button"
                onClick={() => setFlipV(!flipV)}
                className={`p-3.5 rounded-xl border text-xs font-medium transition-all flex items-center justify-center gap-2 ${
                  flipV
                    ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-500/25'
                    : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <FlipVertical className="w-4 h-4" />
                <span>Flip Vertical</span>
              </button>

              <button
                type="button"
                onClick={() => setRotation((prev) => (prev + 90) % 360)}
                className="p-3.5 rounded-xl border bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-300 text-xs font-medium transition-all flex items-center justify-center gap-2"
              >
                <RotateCw className="w-4 h-4" />
                <span>Rotate 90° CW</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setFlipH(false);
                  setFlipV(false);
                  setRotation(0);
                }}
                className="p-3.5 rounded-xl border bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white text-xs font-medium transition-all flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reset All</span>
              </button>
            </div>
          </div>

          {/* Status readout */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-xs text-slate-400 flex justify-between">
            <span>Rotation: <strong className="text-white font-mono">{rotation}°</strong></span>
            <span>Mirror: <strong className="text-blue-400">{flipH ? 'Active' : 'Off'}</strong></span>
            <span>Vertical: <strong className="text-blue-400">{flipV ? 'Active' : 'Off'}</strong></span>
          </div>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="p-3 rounded-2xl border border-slate-800 bg-black/60 max-w-[540px] w-full flex items-center justify-center shadow-2xl overflow-hidden">
                  <img
                    src={result.image_data}
                    alt="Transformed"
                    className="max-h-[420px] w-auto drop-shadow-2xl transition-transform duration-200 rounded-lg object-contain"
                  />
                </div>
                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Dimensions: <span className="text-slate-200 font-mono font-medium">{result.width}×{result.height}</span> • Angle: <span className="text-blue-400 font-mono font-medium">{result.rotate_deg}°</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white rounded-xl shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Flipped PNG
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-blue-950/20 border border-blue-900/30 flex items-center justify-center mx-auto text-blue-400">
                  <FlipHorizontal className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Flip</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Upload an image to mirror horizontally, flip vertically, or rotate losslessly in-browser.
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
