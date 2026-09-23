import React, { useState, useRef } from 'react';
import { Upload, Sparkles, Scissors, Download, RefreshCw, ShieldCheck, Clock, Palette, User } from 'lucide-react';
import { Hairstyle, HairColor, HairstyleChangeResponse } from './types';

const HAIRSTYLES: { id: Hairstyle; label: string; desc: string }[] = [
  { id: 'bob', label: 'French Bob', desc: 'Chic chin-length sleek cut' },
  { id: 'long_wavy', label: 'Long Waves', desc: 'Voluminous flowing layers' },
  { id: 'pixie', label: 'Modern Pixie', desc: 'Tapered sides & wispy bangs' },
  { id: 'fade', label: 'Textured Fade', desc: 'Clean taper with styled top' },
  { id: 'buzz_cut', label: 'Sharp Buzz', desc: 'Clean uniform clipper trim' },
  { id: 'curls', label: 'Defined Curls', desc: 'Tight bouncy spirals & volume' },
  { id: 'braids', label: 'Box Braids', desc: 'Intricate neat parted braids' },
];

const COLORS: { id: HairColor; label: string; colorHex: string }[] = [
  { id: 'blonde', label: 'Platinum Blonde', colorHex: '#fef08a' },
  { id: 'copper', label: 'Copper Auburn', colorHex: '#ea580c' },
  { id: 'black', label: 'Raven Black', colorHex: '#18181b' },
  { id: 'brown', label: 'Chestnut Brown', colorHex: '#78350f' },
  { id: 'silver', label: 'Silver Gray', colorHex: '#cbd5e1' },
  { id: 'pink', label: 'Pastel Rose', colorHex: '#f472b6' },
  { id: 'cyan', label: 'Electric Cyan', colorHex: '#06b6d4' },
  { id: 'original', label: 'Keep Original', colorHex: '#64748b' },
];

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [hairstyle, setHairstyle] = useState<Hairstyle>('bob');
  const [hairColor, setHairColor] = useState<HairColor>('copper');
  const [strength, setStrength] = useState(0.75);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HairstyleChangeResponse | null>(null);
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

  const handleChangeHair = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) {
      setError('Please upload a portrait photo first.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8008/api/change-hair', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image,
          hairstyle,
          hair_color: hairColor,
          strength
        })
      });

      if (!response.ok) {
        throw new Error(`Hairstyle generation failed with HTTP status ${response.status}`);
      }

      const data: HairstyleChangeResponse = await response.json();
      setResult(data);
      setViewMode('transformed');
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local portrait engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-fuchsia-500 to-amber-500 flex items-center justify-center shadow-lg shadow-fuchsia-500/20">
            <Scissors className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-fuchsia-200 to-amber-400 bg-clip-text text-transparent">
              Hairstyle & Color Changer
            </h1>
            <p className="text-xs text-slate-400">Tool #9 &bull; Xennials Local AI Studio</p>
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
          <form onSubmit={handleChangeHair} className="flex flex-col gap-5">
            {/* Image Ingestion */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Portrait / Selfie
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
                  <img src={image} alt="Portrait" className="w-full h-52 object-cover" />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs font-semibold text-white transition gap-2"
                  >
                    <Upload className="w-4 h-4" /> Change Portrait
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-white/10 hover:border-fuchsia-500/50 rounded-xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#0b0f19] transition"
                >
                  <User className="w-6 h-6 text-slate-400" />
                  <p className="text-xs font-medium text-slate-300">Upload Portrait or Selfie</p>
                  <p className="text-[11px] text-slate-500">Preserves facial features & identity</p>
                </div>
              )}
            </div>

            {/* Hairstyle Selection */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Choose Hairstyle
              </label>
              <div className="grid grid-cols-2 gap-2">
                {HAIRSTYLES.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setHairstyle(h.id)}
                    className={`p-2.5 rounded-xl border text-left flex flex-col gap-0.5 transition ${
                      hairstyle === h.id
                        ? 'bg-fuchsia-600/20 border-fuchsia-500 text-fuchsia-200'
                        : 'bg-[#0b0f19] border-white/5 text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <span className="text-xs font-semibold">{h.label}</span>
                    <span className="text-[10px] text-slate-500 line-clamp-1">{h.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Hair Color Selection */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Hair Color Tone
              </label>
              <div className="grid grid-cols-4 gap-2">
                {COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setHairColor(c.id)}
                    className={`p-2 rounded-xl border flex flex-col items-center gap-1.5 transition ${
                      hairColor === c.id
                        ? 'border-fuchsia-500 bg-fuchsia-500/10 text-white'
                        : 'border-white/5 bg-[#0b0f19] text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <div
                      className="w-5 h-5 rounded-full border border-white/20 shadow-sm"
                      style={{ backgroundColor: c.colorHex }}
                    />
                    <span className="text-[10px] font-medium text-center truncate w-full">{c.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Denoise Strength */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold uppercase tracking-wider text-slate-400">Restyling Strength</span>
                <span className="text-fuchsia-400 font-mono font-semibold">{Math.round(strength * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.4"
                max="0.95"
                step="0.05"
                value={strength}
                onChange={(e) => setStrength(Number(e.target.value))}
                className="w-full accent-fuchsia-500 bg-[#0b0f19] h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-fuchsia-500 via-pink-500 to-amber-500 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-fuchsia-500/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Styling Hair Strands...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Preview New Hairstyle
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
                  <div className="w-16 h-16 rounded-full border-4 border-fuchsia-500/20 border-t-fuchsia-500 animate-spin" />
                  <Scissors className="w-6 h-6 text-fuchsia-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Applying Inpainted Hairstyle</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Masking scalp coordinates and running ControlNet identity lock...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <Scissors className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">Ready for Hair Transformation</h3>
                <p className="text-xs text-slate-500">
                  Upload a portrait on the left and select your preferred hairstyle and color to see instant previews.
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
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'transformed' ? 'bg-fuchsia-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      New Hairstyle
                    </button>
                    <button
                      onClick={() => setViewMode('original')}
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'original' ? 'bg-fuchsia-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      Original
                    </button>
                    <button
                      onClick={() => setViewMode('split')}
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'split' ? 'bg-fuchsia-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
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
                      alt="Transformed Hair"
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
                        <span className="text-[11px] text-fuchsia-400 mb-1 font-semibold">NEW STYLE</span>
                        <img src={result.result_image_url} alt="New Hairstyle" className="max-h-[360px] object-contain rounded-lg border border-fuchsia-500/30" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions & Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0f19] border border-white/10 text-xs">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-fuchsia-400" />
                      {result.inference_time_ms}ms
                    </span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.hairstyle.replace('_', ' ')}</span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.hair_color}</span>
                  </div>

                  <a
                    href={result.result_image_url}
                    download="hairstyle_preview.png"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-medium transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Portrait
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
