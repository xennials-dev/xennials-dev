import React, { useState, useRef } from 'react';
import { Upload, Sparkles, Sliders, Download, RefreshCw, Wand2, ShieldCheck, Clock, Image as ImageIcon, Layers } from 'lucide-react';
import { StylePreset, ImageToImageResponse } from './types';

const STYLE_PRESETS: { id: StylePreset; label: string; desc: string }[] = [
  { id: 'cyberpunk', label: 'Cyberpunk', desc: 'Neon teal & purple, futuristic' },
  { id: 'anime', label: 'Anime', desc: 'Studio Ghibli / Makoto Shinkai' },
  { id: 'watercolor', label: 'Watercolor', desc: 'Soft pastel translucent washes' },
  { id: 'clay', label: 'Claymation', desc: 'Hand-sculpted plasticine 3D' },
  { id: 'pixel_art', label: 'Pixel Art', desc: '16-bit retro arcade aesthetic' },
  { id: 'oil_painting', label: 'Oil Painting', desc: 'Classical museum impasto canvas' },
  { id: 'photorealistic', label: 'Photorealistic', desc: '8k RAW photo, sharp focus' },
  { id: 'none', label: 'Custom', desc: 'Pure prompt guidance' },
];

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('blurry, low quality, distorted, deformed');
  const [strength, setStrength] = useState(0.75);
  const [stylePreset, setStylePreset] = useState<StylePreset>('cyberpunk');
  const [enhancePrompt, setEnhancePrompt] = useState(true);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ImageToImageResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'transformed' | 'original' | 'split'>('transformed');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setImage(event.target?.result as string);
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) {
      setError('Please upload a source image first.');
      return;
    }
    if (!prompt.trim()) {
      setError('Please describe the desired transformation.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8002/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image,
          prompt,
          negative_prompt: negativePrompt,
          strength,
          style_preset: stylePreset,
          enhance_prompt: enhancePrompt
        })
      });

      if (!response.ok) {
        throw new Error(`Transformation failed with HTTP status ${response.status}`);
      }

      const data: ImageToImageResponse = await response.json();
      setResult(data);
      setActiveTab('transformed');
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local img2img engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Wand2 className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-cyan-200 to-indigo-400 bg-clip-text text-transparent">
              Image to Image Synthesizer
            </h1>
            <p className="text-xs text-slate-400">Tool #3 &bull; Xennials Local AI Studio</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            100% Local Air-Gapped
          </span>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form Panel */}
        <section className="lg:col-span-5 flex flex-col gap-6 bg-[#0f172a]/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
          <form onSubmit={handleGenerate} className="flex flex-col gap-5">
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
                <div className="relative group rounded-xl overflow-hidden border border-white/10 max-h-48 flex items-center justify-center bg-black/40">
                  <img src={image} alt="Source" className="w-full h-48 object-cover" />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs font-semibold text-white transition gap-2"
                  >
                    <Upload className="w-4 h-4" /> Change Image
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-white/10 hover:border-cyan-500/50 rounded-xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#0b0f19] transition"
                >
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400">
                    <Upload className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-medium text-slate-300">Click or Drag & Drop image</p>
                  <p className="text-[11px] text-slate-500">PNG, JPG, WEBP up to 20MB</p>
                </div>
              )}
            </div>

            {/* Prompt */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Transformation Prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Turn into a futuristic cyberpunk cyborg with glowing blue neon eyes..."
                className="w-full h-24 bg-[#0b0f19] border border-white/10 rounded-xl p-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none transition"
                required
              />
            </div>

            {/* Style Presets */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Style Preset
              </label>
              <div className="grid grid-cols-2 gap-2">
                {STYLE_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setStylePreset(p.id)}
                    className={`p-2.5 rounded-xl border text-left flex flex-col gap-0.5 transition ${
                      stylePreset === p.id
                        ? 'bg-cyan-600/20 border-cyan-500 text-cyan-200'
                        : 'bg-[#0b0f19] border-white/5 text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <span className="text-xs font-semibold">{p.label}</span>
                    <span className="text-[10px] text-slate-500 line-clamp-1">{p.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Strength Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold uppercase tracking-wider text-slate-400">Denoising Strength</span>
                <span className="text-cyan-400 font-mono font-semibold">{Math.round(strength * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.95"
                step="0.05"
                value={strength}
                onChange={(e) => setStrength(Number(e.target.value))}
                className="w-full accent-cyan-500 bg-[#0b0f19] h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>Subtle Details (10%)</span>
                <span>Complete Overhaul (95%)</span>
              </div>
            </div>

            {/* LLM Enhancement */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#0b0f19] border border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-xs text-slate-300 font-medium">Local AI Prompt Director</span>
              </div>
              <input
                type="checkbox"
                checked={enhancePrompt}
                onChange={(e) => setEnhancePrompt(e.target.checked)}
                className="h-4 w-4 accent-cyan-500 rounded cursor-pointer"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Transforming Image...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  Transform Image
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
                  <div className="w-16 h-16 rounded-full border-4 border-cyan-500/20 border-t-cyan-500 animate-spin" />
                  <Sparkles className="w-6 h-6 text-cyan-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Reimagining Visual Latents</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Applying {Math.round(strength * 100)}% structural denoising across local diffusion layers...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <ImageIcon className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">Ready for Transformation</h3>
                <p className="text-xs text-slate-500">
                  Upload an image on the left, describe your desired artistic transformation, and click Transform.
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
                {/* View Mode Toggle */}
                <div className="flex justify-center">
                  <div className="flex bg-[#0b0f19] p-1 rounded-xl border border-white/10 gap-1 text-xs">
                    <button
                      onClick={() => setActiveTab('transformed')}
                      className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'transformed' ? 'bg-cyan-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      Transformed Output
                    </button>
                    <button
                      onClick={() => setActiveTab('original')}
                      className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'original' ? 'bg-cyan-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      Original Source
                    </button>
                    <button
                      onClick={() => setActiveTab('split')}
                      className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'split' ? 'bg-cyan-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      Side by Side
                    </button>
                  </div>
                </div>

                {/* Display Canvas */}
                <div className="relative rounded-xl overflow-hidden border border-white/15 bg-black flex items-center justify-center shadow-2xl min-h-[380px]">
                  {activeTab === 'transformed' && (
                    <img
                      src={result.transformed_image_url}
                      alt="Transformed"
                      className="w-full max-h-[460px] object-contain"
                    />
                  )}
                  {activeTab === 'original' && (
                    <img
                      src={result.original_image_url}
                      alt="Original"
                      className="w-full max-h-[460px] object-contain"
                    />
                  )}
                  {activeTab === 'split' && (
                    <div className="grid grid-cols-2 gap-2 w-full p-2">
                      <div className="flex flex-col items-center">
                        <span className="text-[11px] text-slate-400 mb-1 font-semibold">ORIGINAL</span>
                        <img src={result.original_image_url} alt="Original" className="max-h-[360px] object-contain rounded-lg border border-white/10" />
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-[11px] text-cyan-400 mb-1 font-semibold">TRANSFORMED</span>
                        <img src={result.transformed_image_url} alt="Transformed" className="max-h-[360px] object-contain rounded-lg border border-cyan-500/30" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Metadata & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0f19] border border-white/10 text-xs">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      {result.inference_time_ms}ms
                    </span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.style_preset} Style</span>
                    <span>&bull;</span>
                    <span>Strength: {Math.round(result.strength * 100)}%</span>
                  </div>

                  <a
                    href={result.transformed_image_url}
                    download="transformed_image.png"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Transformed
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
