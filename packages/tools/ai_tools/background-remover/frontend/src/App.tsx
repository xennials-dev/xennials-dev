import React, { useState, useRef } from 'react';
import { Upload, Scissors, Download, RefreshCw, ShieldCheck, Clock, Sparkles, Layers, Sliders, Palette } from 'lucide-react';
import { ModelVariant, BgReplacement, RemoveBackgroundResponse } from './types';

const MODEL_PRESETS: { id: ModelVariant; label: string; desc: string }[] = [
  { id: 'birefnet', label: 'BiRefNet (Ultra Hair)', desc: 'Best for portraits, fine hair strands, and soft edges' },
  { id: 'u2net', label: 'U2Net (General)', desc: 'Optimized for products, pets, cars, and general objects' },
  { id: 'isnet', label: 'IS-Net (Graphics)', desc: 'Crisp boundaries for logos, illustrations, and 3D models' },
];

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [modelVariant, setModelVariant] = useState<ModelVariant>('birefnet');
  const [bgReplacement, setBgReplacement] = useState<BgReplacement>('transparent');
  const [bgColor, setBgColor] = useState('#ffffff');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RemoveBackgroundResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'cutout' | 'original' | 'split'>('cutout');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      setImage(ev.target?.result as string);
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveBg = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) {
      setError('Please upload an image first.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8007/api/remove-bg', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image,
          model_variant: modelVariant,
          background_replacement: bgReplacement,
          bg_color: bgColor
        })
      });

      if (!response.ok) {
        throw new Error(`Background removal failed with HTTP status ${response.status}`);
      }

      const data: RemoveBackgroundResponse = await response.json();
      setResult(data);
      setViewMode('cutout');
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local rembg engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-rose-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-rose-500/20">
            <Scissors className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-rose-200 to-indigo-400 bg-clip-text text-transparent">
              Background Remover
            </h1>
            <p className="text-xs text-slate-400">Tool #8 &bull; Xennials Local AI Studio</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            100% Local Air-Gapped (Private)
          </span>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form Panel */}
        <section className="lg:col-span-5 flex flex-col gap-6 bg-[#0f172a]/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
          <form onSubmit={handleRemoveBg} className="flex flex-col gap-5">
            {/* Image Ingestion */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Source Image
              </label>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
              {image ? (
                <div className="relative group rounded-xl overflow-hidden border border-white/10 max-h-56 flex items-center justify-center bg-black/40">
                  <img src={image} alt="Source" className="w-full h-56 object-contain" />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs font-semibold text-white transition gap-2"
                  >
                    <Upload className="w-4 h-4" /> Replace Image
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-white/10 hover:border-rose-500/50 rounded-xl p-8 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#0b0f19] transition"
                >
                  <Upload className="w-6 h-6 text-slate-400" />
                  <p className="text-xs font-medium text-slate-300">Click or Drag & Drop photo</p>
                  <p className="text-[11px] text-slate-500">Portraits, e-commerce products, animals & graphics</p>
                </div>
              )}
            </div>

            {/* Model Architecture */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Segmentation Engine
              </label>
              <div className="grid grid-cols-1 gap-2">
                {MODEL_PRESETS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setModelVariant(m.id)}
                    className={`p-3 rounded-xl border text-left flex flex-col gap-0.5 transition ${
                      modelVariant === m.id
                        ? 'bg-rose-600/20 border-rose-500 text-rose-200'
                        : 'bg-[#0b0f19] border-white/5 text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <span className="text-xs font-semibold">{m.label}</span>
                    <span className="text-[11px] text-slate-500">{m.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Background Backdrop Options */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Background Backdrop
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'transparent', label: 'Transparent' },
                  { id: 'solid_color', label: 'Solid Color' },
                  { id: 'blur', label: 'Blur Original' },
                ].map((bg) => (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => setBgReplacement(bg.id as BgReplacement)}
                    className={`py-2 text-xs font-medium rounded-xl border transition ${
                      bgReplacement === bg.id
                        ? 'bg-rose-600 border-rose-500 text-white'
                        : 'bg-[#0b0f19] border-white/5 text-slate-400 hover:border-white/20'
                    }`}
                  >
                    {bg.label}
                  </button>
                ))}
              </div>

              {bgReplacement === 'solid_color' && (
                <div className="mt-2 flex items-center gap-3 p-2.5 bg-[#0b0f19] rounded-xl border border-white/10">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                  />
                  <span className="text-xs text-slate-300 font-mono">{bgColor}</span>
                </div>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-rose-500 via-pink-500 to-indigo-600 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Isolating Foreground Subject...
                </>
              ) : (
                <>
                  <Scissors className="w-4 h-4" />
                  Remove Background
                </>
              )}
            </button>
          </form>
        </section>

        {/* Right Output Panel */}
        <section className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex-1 bg-[#0f172a]/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl flex flex-col items-center justify-center relative overflow-hidden min-h-[460px]">
            {loading && (
              <div className="flex flex-col items-center gap-4 text-center z-20">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-rose-500/20 border-t-rose-500 animate-spin" />
                  <Scissors className="w-6 h-6 text-rose-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Segmenting Alpha Transparency</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Running BiRefNet boundary refinement and edge feathering...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <Scissors className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">No Cutout Generated Yet</h3>
                <p className="text-xs text-slate-500">
                  Upload an image on the left and select your segmentation engine to extract clean PNGs.
                </p>
              </div>
            )}

            {error && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs text-center max-w-md">
                <p className="font-semibold">Notice</p>
                <p className="mt-1 text-slate-300">{error}</p>
              </div>
            )}

            {!loading && result && (
              <div className="w-full flex flex-col gap-4">
                {/* View Mode Switcher */}
                <div className="flex justify-center">
                  <div className="flex bg-[#0b0f19] p-1 rounded-xl border border-white/10 gap-1 text-xs">
                    <button
                      onClick={() => setViewMode('cutout')}
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'cutout' ? 'bg-rose-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      Transparent Cutout
                    </button>
                    <button
                      onClick={() => setViewMode('original')}
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'original' ? 'bg-rose-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      Original Source
                    </button>
                    <button
                      onClick={() => setViewMode('split')}
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'split' ? 'bg-rose-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      Side by Side
                    </button>
                  </div>
                </div>

                {/* Display Canvas with Checkered Background for Transparency */}
                <div className="relative rounded-xl overflow-hidden border border-white/15 bg-checkered flex items-center justify-center shadow-2xl min-h-[380px]">
                  {viewMode === 'cutout' && (
                    <img
                      src={result.cutout_image_url}
                      alt="Cutout"
                      className="w-full max-h-[460px] object-contain"
                    />
                  )}
                  {viewMode === 'original' && (
                    <img
                      src={result.original_image_url}
                      alt="Original"
                      className="w-full max-h-[460px] object-contain"
                    />
                  )}
                  {viewMode === 'split' && (
                    <div className="grid grid-cols-2 gap-2 w-full p-2">
                      <div className="flex flex-col items-center">
                        <span className="text-[11px] text-slate-400 mb-1 font-semibold">ORIGINAL</span>
                        <img src={result.original_image_url} alt="Original" className="max-h-[360px] object-contain rounded-lg border border-white/10" />
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-[11px] text-rose-400 mb-1 font-semibold">CUTOUT</span>
                        <img src={result.cutout_image_url} alt="Cutout" className="max-h-[360px] object-contain rounded-lg border border-rose-500/30" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions & Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0f19] border border-white/10 text-xs">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-rose-400" />
                      {result.inference_time_ms}ms
                    </span>
                    <span>&bull;</span>
                    <span className="uppercase">{result.model_variant}</span>
                    <span>&bull;</span>
                    <span>Lossless Alpha PNG</span>
                  </div>

                  <a
                    href={result.cutout_image_url}
                    download="transparent_cutout.png"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PNG
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
