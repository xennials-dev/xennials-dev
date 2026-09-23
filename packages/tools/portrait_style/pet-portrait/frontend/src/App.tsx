import React, { useState, useRef } from 'react';
import { Upload, Crown, Sparkles, Download, RefreshCw, ShieldCheck, Clock, Heart, Award } from 'lucide-react';
import { PetTheme, PetPortraitResponse } from './types';

const THEMES: { id: PetTheme; label: string; desc: string; icon: any; gradient: string }[] = [
  { id: 'royal_renaissance', label: 'Royal Renaissance', desc: 'Regal velvet cape, gold medals & palace hall', icon: Crown, gradient: 'from-amber-500 to-yellow-600' },
  { id: 'cyberpunk_scout', label: 'Cyberpunk Scout', desc: 'Neon visor, cyber armor & rainy metropolis', icon: Sparkles, gradient: 'from-cyan-500 to-purple-600' },
  { id: 'pixar_3d', label: 'Disney / Pixar 3D', desc: 'Expressive glossy eyes & fluffy animated fur', icon: Heart, gradient: 'from-rose-400 to-orange-500' },
  { id: 'astronaut', label: 'Space Astronaut', desc: 'NASA flight suit floating in celestial nebula', icon: Award, gradient: 'from-indigo-600 to-sky-400' },
  { id: 'oil_canvas', label: 'Classical Oil Canvas', desc: 'Timeless museum fine-art oil brushstrokes', icon: Crown, gradient: 'from-stone-600 to-amber-700' },
];

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [theme, setTheme] = useState<PetTheme>('royal_renaissance');
  const [petName, setPetName] = useState('Sir Winston');
  const [strength, setStrength] = useState(0.75);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PetPortraitResponse | null>(null);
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
      setError('Please upload a photo of your pet.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8010/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image,
          theme,
          pet_name: petName,
          strength
        })
      });

      if (!response.ok) {
        throw new Error(`Portrait generation failed with HTTP status ${response.status}`);
      }

      const data: PetPortraitResponse = await response.json();
      setResult(data);
      setViewMode('transformed');
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local pet portrait engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Crown className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-amber-200 to-rose-400 bg-clip-text text-transparent">
              Pet Portrait Studio
            </h1>
            <p className="text-xs text-slate-400">Tool #11 &bull; Xennials Local AI Studio</p>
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
                Pet Photograph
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
                  <img src={image} alt="Pet" className="w-full h-52 object-cover" />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs font-semibold text-white transition gap-2"
                  >
                    <Upload className="w-4 h-4" /> Change Pet Photo
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-white/10 hover:border-amber-500/50 rounded-xl p-8 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#0b0f19] transition"
                >
                  <Heart className="w-6 h-6 text-slate-400" />
                  <p className="text-xs font-medium text-slate-300">Click or Drag & Drop pet photo</p>
                  <p className="text-[11px] text-slate-500">Dogs, cats, birds, rabbits & exotic pets</p>
                </div>
              )}
            </div>

            {/* Themes */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Portrait Staging Theme
              </label>
              <div className="grid grid-cols-1 gap-2">
                {THEMES.map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTheme(t.id)}
                      className={`p-3 rounded-xl border text-left flex items-center gap-3 transition ${
                        theme === t.id
                          ? 'border-amber-500 bg-amber-500/10 text-white'
                          : 'border-white/5 bg-[#0b0f19] text-slate-400 hover:border-white/20'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-lg bg-gradient-to-tr ${t.gradient} flex items-center justify-center text-white flex-shrink-0 shadow-sm`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-semibold text-slate-200 block">{t.label}</span>
                        <p className="text-[11px] text-slate-400 truncate">{t.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pet Name Plaque */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Pet Name Plaque (Optional)
              </label>
              <input
                type="text"
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                placeholder="e.g. Duke Barnaby, Luna, Captain Bark"
                className="w-full bg-[#0b0f19] border border-white/10 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition"
              />
            </div>

            {/* Strength */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold uppercase tracking-wider text-slate-400">Styling Transformation</span>
                <span className="text-amber-400 font-mono font-semibold">{Math.round(strength * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.4"
                max="0.95"
                step="0.05"
                value={strength}
                onChange={(e) => setStrength(Number(e.target.value))}
                className="w-full accent-amber-500 bg-[#0b0f19] h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Generating Regal Portrait...
                </>
              ) : (
                <>
                  <Crown className="w-4 h-4" />
                  Crown Your Pet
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
                  <Crown className="w-6 h-6 text-amber-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Staging Regal Pet Attire</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Preserving facial fur contour while rendering royal garments and golden frame...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <Crown className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">Ready for Royalty</h3>
                <p className="text-xs text-slate-500">
                  Upload a photo of your pet and select a theme to generate an heirloom-grade portrait.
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
                      Pet Portrait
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
                      alt="Regal Pet"
                      className="w-full max-h-[460px] object-contain"
                    />
                  )}
                  {viewMode === 'original' && (
                    <img
                      src={result.original_image_url}
                      alt="Original Pet"
                      className="w-full max-h-[460px] object-contain"
                    />
                  )}
                  {viewMode === 'split' && (
                    <div className="grid grid-cols-2 gap-2 w-full p-2">
                      <div className="flex flex-col items-center">
                        <span className="text-[11px] text-slate-400 mb-1 font-semibold">ORIGINAL PET</span>
                        <img src={result.original_image_url} alt="Original" className="max-h-[360px] object-contain rounded-lg border border-white/10" />
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-[11px] text-amber-400 mb-1 font-semibold">REGAL PORTRAIT</span>
                        <img src={result.result_image_url} alt="Regal" className="max-h-[360px] object-contain rounded-lg border border-amber-500/30" />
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
                    <span className="capitalize">{result.theme.replace('_', ' ')}</span>
                    {result.pet_name && (
                      <>
                        <span>&bull;</span>
                        <span className="text-amber-300 font-semibold">{result.pet_name}</span>
                      </>
                    )}
                  </div>

                  <a
                    href={result.result_image_url}
                    download="pet_portrait.png"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-medium transition"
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
