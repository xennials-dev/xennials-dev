import React, { useState, useRef } from 'react';
import { Upload, Sparkles, Wand2, Download, RefreshCw, ShieldCheck, Clock, Heart, Eye } from 'lucide-react';
import { AnimeStyle, AnimeExpression, AnimePortraitResponse } from './types';

const STYLES: { id: AnimeStyle; label: string; studio: string; desc: string; gradient: string }[] = [
  { id: 'ghibli', label: 'Studio Ghibli', studio: 'Hayao Miyazaki', desc: 'Hand-drawn watercolor pastoral nostalgic warmth', gradient: 'from-emerald-500 to-amber-500' },
  { id: 'shinkai', label: 'Makoto Shinkai', studio: 'CoMix Wave Films', desc: 'Radiant volumetric cumulus clouds & golden hour', gradient: 'from-sky-500 to-indigo-600' },
  { id: 'shonen', label: 'Modern Shonen', studio: 'Ufotable / Mappa', desc: 'Sharp ink contours, heroic posture & cell shading', gradient: 'from-amber-500 to-rose-600' },
  { id: 'retro_90s', label: '90s Retro Cel', studio: 'Classic Toei / Sunrise', desc: 'Authentic hand-painted cel tones & VHS warmth', gradient: 'from-purple-600 to-pink-500' },
  { id: 'edgerunner', label: 'Cyberpunk Edgerunner', studio: 'Studio Trigger', desc: 'High-contrast neon yellow/magenta & graphic shadows', gradient: 'from-yellow-400 via-pink-500 to-cyan-500' },
  { id: 'chibi', label: 'Kawaii Chibi', studio: 'Sanrio / Kyoto Style', desc: 'Sparkling large glossy eyes & adorable proportions', gradient: 'from-pink-400 to-rose-400' },
];

const EXPRESSIONS: { id: AnimeExpression; label: string }[] = [
  { id: 'confident', label: 'Confident Smirk' },
  { id: 'happy', label: 'Radiant Happy' },
  { id: 'serene', label: 'Peaceful Serene' },
  { id: 'determined', label: 'Determined Hero' },
];

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [animeStyle, setAnimeStyle] = useState<AnimeStyle>('ghibli');
  const [expression, setExpression] = useState<AnimeExpression>('confident');
  const [strength, setStrength] = useState(0.75);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnimePortraitResponse | null>(null);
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

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) {
      setError('Please upload a portrait image first.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8012/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image,
          anime_style: animeStyle,
          expression,
          strength
        })
      });

      if (!response.ok) {
        throw new Error(`Anime portrait generation failed with HTTP status ${response.status}`);
      }

      const data: AnimePortraitResponse = await response.json();
      setResult(data);
      setViewMode('transformed');
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local anime engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-pink-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-pink-500/20">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-pink-200 to-indigo-400 bg-clip-text text-transparent">
              Anime Portrait Studio
            </h1>
            <p className="text-xs text-slate-400">Tool #13 &bull; Xennials Local AI Studio</p>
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
          <form onSubmit={handleGenerate} className="flex flex-col gap-5">
            {/* Image Ingestion */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Real World Portrait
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
                  <img src={image} alt="Selfie" className="w-full h-52 object-cover" />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs font-semibold text-white transition gap-2"
                  >
                    <Upload className="w-4 h-4" /> Change Photo
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-white/10 hover:border-pink-500/50 rounded-xl p-8 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#0b0f19] transition"
                >
                  <Sparkles className="w-6 h-6 text-slate-400" />
                  <p className="text-xs font-medium text-slate-300">Click or Drag & Drop portrait</p>
                  <p className="text-[11px] text-slate-500">Selfies, headshots, cosplay & photos</p>
                </div>
              )}
            </div>

            {/* Anime Studios */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Studio Anime Aesthetic
              </label>
              <div className="grid grid-cols-1 gap-2 max-h-56 overflow-y-auto pr-1">
                {STYLES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setAnimeStyle(s.id)}
                    className={`p-3 rounded-xl border text-left flex items-center gap-3 transition ${
                      animeStyle === s.id
                        ? 'border-pink-500 bg-pink-500/10 text-white'
                        : 'border-white/5 bg-[#0b0f19] text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-lg bg-gradient-to-tr ${s.gradient} flex-shrink-0 shadow-sm`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-200">{s.label}</span>
                        <span className="text-[10px] text-pink-400 font-medium">{s.studio}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 truncate">{s.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Expressions */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Character Expression
              </label>
              <div className="grid grid-cols-2 gap-2">
                {EXPRESSIONS.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => setExpression(e.id)}
                    className={`p-2.5 rounded-xl border text-center text-xs font-medium transition ${
                      expression === e.id
                        ? 'border-pink-500 bg-pink-600/20 text-pink-200'
                        : 'border-white/5 bg-[#0b0f19] text-slate-400 hover:border-white/20'
                    }`}
                  >
                    {e.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Strength */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold uppercase tracking-wider text-slate-400">Stylization Intensity</span>
                <span className="text-pink-400 font-mono font-semibold">{Math.round(strength * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.4"
                max="0.95"
                step="0.05"
                value={strength}
                onChange={(e) => setStrength(Number(e.target.value))}
                className="w-full accent-pink-500 bg-[#0b0f19] h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-pink-500 via-rose-500 to-indigo-600 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-pink-500/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Drawing Anime Character...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  Generate Anime Portrait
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
                  <div className="w-16 h-16 rounded-full border-4 border-pink-500/20 border-t-pink-500 animate-spin" />
                  <Sparkles className="w-6 h-6 text-pink-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Executing Anime Latent Synthesis</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Translating facial contours into studio key visual lineart and cell shading...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <Sparkles className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">Awaiting Portrait</h3>
                <p className="text-xs text-slate-500">
                  Upload a portrait photo on the left and select your favorite anime studio preset.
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
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'transformed' ? 'bg-pink-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      Anime Artwork
                    </button>
                    <button
                      onClick={() => setViewMode('original')}
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'original' ? 'bg-pink-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      Original
                    </button>
                    <button
                      onClick={() => setViewMode('split')}
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'split' ? 'bg-pink-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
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
                      alt="Anime Character"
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
                        <span className="text-[11px] text-pink-400 mb-1 font-semibold">ANIME AVATAR</span>
                        <img src={result.result_image_url} alt="Anime" className="max-h-[360px] object-contain rounded-lg border border-pink-500/30" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions & Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0f19] border border-white/10 text-xs">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-pink-400" />
                      {result.inference_time_ms}ms
                    </span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.anime_style.replace('_', ' ')} Studio</span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.expression}</span>
                  </div>

                  <a
                    href={result.result_image_url}
                    download="anime_portrait.png"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pink-600 hover:bg-pink-500 text-white font-medium transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Anime Portrait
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
