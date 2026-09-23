import React, { useState, useRef } from 'react';
import { Upload, Briefcase, Sparkles, Download, RefreshCw, ShieldCheck, Clock, Building, Camera, User } from 'lucide-react';
import { AttireStyle, BackdropOption, GenderPresentation, HeadshotResponse } from './types';

const ATTIRES: { id: AttireStyle; label: string; desc: string }[] = [
  { id: 'executive_suit', label: 'Executive Suit', desc: 'Bespoke navy/charcoal wool suit & crisp shirt' },
  { id: 'smart_blazer', label: 'Smart Blazer', desc: 'Tailored modern jacket with open collar' },
  { id: 'studio_knit', label: 'Creative Studio Knit', desc: 'Minimalist merino turtleneck, agency aesthetic' },
  { id: 'tech_casual', label: 'Tech Founder Casual', desc: 'Pressed Oxford button-down shirt' },
  { id: 'healthcare', label: 'Healthcare & Lab', desc: 'Crisp medical doctor / clinical lab coat' },
];

const BACKDROPS: { id: BackdropOption; label: string; desc: string }[] = [
  { id: 'modern_office', label: 'Modern Office', desc: 'Architectural glass & boardroom depth of field' },
  { id: 'studio_gray', label: 'Studio Gray', desc: 'Classic neutral studio backdrop with soft vignette' },
  { id: 'architectural_brick', label: 'Loft Brick', desc: 'Warm creative agency exposed brick bokeh' },
  { id: 'urban_bokeh', label: 'Urban Daylight', desc: 'Natural outdoor city business district lighting' },
];

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [attire, setAttire] = useState<AttireStyle>('executive_suit');
  const [backdrop, setBackdrop] = useState<BackdropOption>('modern_office');
  const [gender, setGender] = useState<GenderPresentation>('neutral');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HeadshotResponse | null>(null);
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
      setError('Please upload a casual selfie or portrait first.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8011/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image,
          attire,
          backdrop,
          gender_presentation: gender
        })
      });

      if (!response.ok) {
        throw new Error(`Headshot generation failed with HTTP status ${response.status}`);
      }

      const data: HeadshotResponse = await response.json();
      setResult(data);
      setViewMode('transformed');
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local headshot engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Briefcase className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-blue-200 to-indigo-400 bg-clip-text text-transparent">
              AI Professional Headshot Studio
            </h1>
            <p className="text-xs text-slate-400">Tool #12 &bull; Xennials Local AI Studio</p>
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
                Casual Selfie or Snapshot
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
                  className="border-2 border-dashed border-white/10 hover:border-blue-500/50 rounded-xl p-8 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#0b0f19] transition"
                >
                  <Camera className="w-6 h-6 text-slate-400" />
                  <p className="text-xs font-medium text-slate-300">Click or Drag & Drop selfie</p>
                  <p className="text-[11px] text-slate-500">Neutral expression, clear lighting recommended</p>
                </div>
              )}
            </div>

            {/* Wardrobe / Attire */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Executive Wardrobe
              </label>
              <div className="grid grid-cols-1 gap-2">
                {ATTIRES.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setAttire(a.id)}
                    className={`p-3 rounded-xl border text-left flex flex-col gap-0.5 transition ${
                      attire === a.id
                        ? 'border-blue-500 bg-blue-600/20 text-blue-200'
                        : 'border-white/5 bg-[#0b0f19] text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <span className="text-xs font-semibold">{a.label}</span>
                    <span className="text-[11px] text-slate-500">{a.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Backdrop */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Environment & Lighting
              </label>
              <div className="grid grid-cols-2 gap-2">
                {BACKDROPS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBackdrop(b.id)}
                    className={`p-2.5 rounded-xl border text-left flex flex-col gap-0.5 transition ${
                      backdrop === b.id
                        ? 'border-blue-500 bg-blue-600/20 text-blue-200'
                        : 'border-white/5 bg-[#0b0f19] text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <span className="text-xs font-semibold">{b.label}</span>
                    <span className="text-[10px] text-slate-500 line-clamp-1">{b.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-blue-500 via-indigo-600 to-sky-500 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Generating Executive Headshot...
                </>
              ) : (
                <>
                  <Briefcase className="w-4 h-4" />
                  Generate Professional Headshot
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
                  <div className="w-16 h-16 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin" />
                  <Briefcase className="w-6 h-6 text-blue-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Rendering Executive Lighting</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Preserving facial bone structure while styling bespoke attire and bokeh...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <User className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">Ready to Upgrade Your Profile</h3>
                <p className="text-xs text-slate-500">
                  Upload a selfie on the left and choose your attire and studio background.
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
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'transformed' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      Executive Headshot
                    </button>
                    <button
                      onClick={() => setViewMode('original')}
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'original' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
                    >
                      Original Selfie
                    </button>
                    <button
                      onClick={() => setViewMode('split')}
                      className={`px-3 py-1.5 rounded-lg transition ${viewMode === 'split' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-white'}`}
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
                      alt="Headshot"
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
                        <span className="text-[11px] text-slate-400 mb-1 font-semibold">ORIGINAL SELFIE</span>
                        <img src={result.original_image_url} alt="Original" className="max-h-[360px] object-contain rounded-lg border border-white/10" />
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-[11px] text-blue-400 mb-1 font-semibold">EXECUTIVE HEADSHOT</span>
                        <img src={result.result_image_url} alt="Executive" className="max-h-[360px] object-contain rounded-lg border border-blue-500/30" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions & Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0f19] border border-white/10 text-xs">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-blue-400" />
                      {result.inference_time_ms}ms
                    </span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.attire.replace('_', ' ')}</span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.backdrop.replace('_', ' ')}</span>
                  </div>

                  <a
                    href={result.result_image_url}
                    download="executive_headshot.png"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download 8K Headshot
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
