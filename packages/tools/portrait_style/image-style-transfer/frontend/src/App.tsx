import React, { useState, useRef } from 'react';
import { Upload, Palette, Sparkles, Download, RefreshCw, ShieldCheck, Clock, Layers, Sliders } from 'lucide-react';
import { ArtStyle, StyleTransferResponse } from './types';

const ART_STYLES: { id: ArtStyle; label: string; artist: string; desc: string; gradient: string }[] = [
  { id: 'starry_night', label: 'Starry Night', artist: 'Vincent van Gogh', desc: 'Swirling cobalt impasto & golden light', gradient: 'from-blue-600 to-amber-500' },
  { id: 'monet_impressionism', label: 'Water Lilies', artist: 'Claude Monet', desc: 'Impressionist pastel light and ripples', gradient: 'from-emerald-500 to-violet-500' },
  { id: 'ukiyo_e', label: 'The Great Wave', artist: 'Hokusai', desc: 'Japanese woodblock & sumi-e outlines', gradient: 'from-cyan-600 to-indigo-800' },
  { id: 'picasso_cubism', label: 'Cubism Abstract', artist: 'Pablo Picasso', desc: 'Geometric angular planes & earth tones', gradient: 'from-amber-600 to-stone-700' },
  { id: 'synthwave', label: 'Retro Synthwave', artist: '80s Aesthetic', desc: 'Neon wireframes & blazing sunset glow', gradient: 'from-fuchsia-500 to-cyan-500' },
  { id: 'stained_glass', label: 'Stained Glass', artist: 'Gothic Cathedral', desc: 'Dark lead cames with translucent jewel glass', gradient: 'from-emerald-600 via-amber-500 to-rose-600' },
  { id: 'charcoal', label: 'Charcoal Sketch', artist: 'Academic Fine Art', desc: 'Smudged carbon chiaroscuro & white chalk', gradient: 'from-neutral-700 to-neutral-400' },
];

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [artStyle, setArtStyle] = useState<ArtStyle>('starry_night');
  const [styleWeight, setStyleWeight] = useState(0.8);
  const [preserveColor, setPreserveColor] = useState(false);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<StyleTransferResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'transformed' | 'original' | 'split'>('transformed');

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

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) {
      setError('Please upload a source image first.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8009/api/transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image,
          art_style: artStyle,
          style_weight: styleWeight,
          preserve_color: preserveColor
        })
      });

      if (!response.ok) {
        throw new Error(`Style transfer failed with HTTP status ${response.status}`);
      }

      const data: StyleTransferResponse = await response.json();
      setResult(data);
      setViewMode('transformed');
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local style transfer engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-rose-500/20">
            <Palette className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-amber-200 to-rose-400 bg-clip-text text-transparent">
              Image Style Transfer
            </h1>
            <p className="text-xs text-slate-400">Tool #10 &bull; Xennials Local AI Studio</p>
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
          <form onSubmit={handleTransfer} className="flex flex-col gap-5">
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
                <div className="relative group rounded-xl overflow-hidden border border-white/10 max-h-52 flex items-center justify-center bg-black/40">
                  <img src={image} alt="Source" className="w-full h-52 object-cover" />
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
                  className="border-2 border-dashed border-white/10 hover:border-amber-500/50 rounded-xl p-8 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#0b0f19] transition"
                >
                  <Upload className="w-6 h-6 text-slate-400" />
                  <p className="text-xs font-medium text-slate-300">Click or Drag & Drop photo</p>
                  <p className="text-[11px] text-slate-500">Portraits, landscapes, street scenes, architecture</p>
                </div>
              )}
            </div>

            {/* Curated Art Styles */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Curated Fine Art Style
              </label>
              <div className="grid grid-cols-1 gap-2 max-h-56 overflow-y-auto pr-1">
                {ART_STYLES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setArtStyle(s.id)}
                    className={`p-3 rounded-xl border text-left flex items-center gap-3 transition ${
                      artStyle === s.id
                        ? 'border-amber-500 bg-amber-500/10 text-white'
                        : 'border-white/5 bg-[#0b0f19] text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-lg bg-gradient-to-tr ${s.gradient} flex-shrink-0 shadow-sm`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-200">{s.label}</span>
                        <span className="text-[10px] text-amber-400 font-medium">{s.artist}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 truncate">{s.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Style Weight */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold uppercase tracking-wider text-slate-400">Stylization Intensity</span>
                <span className="text-amber-400 font-mono font-semibold">{Math.round(styleWeight * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="1.0"
                step="0.05"
                value={styleWeight}
                onChange={(e) => setStyleWeight(Number(e.target.value))}
                className="w-full accent-amber-500 bg-[#0b0f19] h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Preserve Color Toggle */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#0b0f19] border border-white/10">
              <span className="text-xs text-slate-300 font-medium">Preserve Source Color Distribution</span>
              <input
                type="checkbox"
                checked={preserveColor}
                onChange={(e) => setPreserveColor(e.target.checked)}
                className="h-4 w-4 accent-amber-500 rounded cursor-pointer"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Applying Neural Brushstrokes...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Transform Into Masterpiece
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
                  <div className="w-16 h-16 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin" />
                  <Palette className="w-6 h-6 text-amber-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Executing Neural Style Transfer</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Optimizing Gram matrix feature maps with local ControlNet lineart retention...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <Palette className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">Canvas Ready for Art</h3>
                <p className="text-xs text-slate-500">
                  Upload a photo on the left and select an artistic masterpiece style to repaint your image.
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
                      onClick={() => setViewMode('transformed')}
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'transformed' ? 'bg-amber-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      Stylized Art
                    </button>
                    <button
                      onClick={() => setViewMode('original')}
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'original' ? 'bg-amber-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      Original
                    </button>
                    <button
                      onClick={() => setViewMode('split')}
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'split' ? 'bg-amber-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      Side by Side
                    </button>
                  </div>
                </div>

                {/* Display Canvas */}
                <div className="relative rounded-xl overflow-hidden border border-white/15 bg-black flex items-center justify-center shadow-2xl min-h-[380px]">
                  {viewMode === 'transformed' && (
                    <img
                      src={result.result_image_url}
                      alt="Artistic Output"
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
                        <span className="text-[11px] text-slate-400 mb-1 font-semibold">ORIGINAL PHOTO</span>
                        <img src={result.original_image_url} alt="Original" className="max-h-[360px] object-contain rounded-lg border border-white/10" />
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-[11px] text-amber-400 mb-1 font-semibold">STYLIZED ARTWORK</span>
                        <img src={result.result_image_url} alt="Stylized" className="max-h-[360px] object-contain rounded-lg border border-amber-500/30" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions & Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0f19] border border-white/10 text-xs">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      {result.inference_time_ms}ms
                    </span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.art_style.replace('_', ' ')}</span>
                    <span>&bull;</span>
                    <span>Intensity: {Math.round(result.style_weight * 100)}%</span>
                  </div>

                  <a
                    href={result.result_image_url}
                    download="stylized_art.png"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-medium transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Artwork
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
