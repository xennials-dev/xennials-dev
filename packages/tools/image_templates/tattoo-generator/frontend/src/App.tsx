import React, { useState } from 'react';
import { PenTool, Sparkles, Download, RefreshCw, ShieldCheck, Clock, FileCheck, Layers } from 'lucide-react';
import { TattooStyle, BodyPlacement, TattooResponse } from './types';

const STYLES: { id: TattooStyle; label: string; desc: string }[] = [
  { id: 'blackwork_dotwork', label: 'Blackwork & Dotwork', desc: 'Sacred geometry, mandalas & intricate stippling' },
  { id: 'fine_line', label: 'Fine Line Minimalist', desc: 'Single needle, delicate botanical & clean outlines' },
  { id: 'traditional', label: 'American Traditional', desc: 'Bold black lines, iconic vintage Sailor Jerry flash' },
  { id: 'irezumi', label: 'Japanese Irezumi', desc: 'Dragons, koi, cherry blossoms & tidal windbars' },
  { id: 'neo_traditional', label: 'Neo-Traditional', desc: 'Lush illustrative color gradients & jewel tones' },
  { id: 'biomechanical', label: 'Biomechanical / Cyber', desc: 'Subdermal hydraulics, cybernetics & 3D cables' },
];

const PLACEMENTS: { id: BodyPlacement; label: string }[] = [
  { id: 'forearm', label: 'Forearm' },
  { id: 'shoulder', label: 'Shoulder Cap' },
  { id: 'chest', label: 'Chest Piece' },
  { id: 'back_spine', label: 'Spine & Back' },
  { id: 'thigh', label: 'Thigh / Leg' },
];

export default function App() {
  const [concept, setConcept] = useState('Geometric wolf howling with pine trees and crescent moon');
  const [tattooStyle, setTattooStyle] = useState<TattooStyle>('blackwork_dotwork');
  const [placement, setPlacement] = useState<BodyPlacement>('forearm');
  const [stencilMode, setStencilMode] = useState(false);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TattooResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!concept.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8014/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          concept,
          tattoo_style: tattooStyle,
          body_placement: placement,
          stencil_mode: stencilMode
        })
      });

      if (!response.ok) {
        throw new Error(`Tattoo generation failed with HTTP status ${response.status}`);
      }

      const data: TattooResponse = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local tattoo engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-slate-200 to-red-600 flex items-center justify-center shadow-lg shadow-red-600/20">
            <PenTool className="h-5 w-5 text-black" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-slate-200 to-red-400 bg-clip-text text-transparent">
              AI Tattoo & Stencil Designer
            </h1>
            <p className="text-xs text-slate-400">Tool #15 &bull; Xennials Local AI Studio</p>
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
            {/* Concept Prompt */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Tattoo Concept & Elements
              </label>
              <textarea
                value={concept}
                onChange={(e) => setConcept(e.target.value)}
                placeholder="e.g. A serpent coiled around an ornate dagger with blooming peonies..."
                className="w-full h-24 bg-[#0b0f19] border border-white/10 rounded-xl p-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-500/50 resize-none transition"
                required
              />
            </div>

            {/* Quick Inspiration Pills */}
            <div className="flex flex-wrap gap-1.5">
              {[
                "Serpent coiled around blooming peony",
                "Japanese koi fish swimming upstream",
                "Cyberpunk cybernetic heart mechanism",
                "Fine line delicate hummingbird"
              ].map((pill, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setConcept(pill)}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 border border-white/5 transition"
                >
                  {pill.slice(0, 26)}...
                </button>
              ))}
            </div>

            {/* Ink Style Selection */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Tattoo Ink Aesthetic
              </label>
              <div className="grid grid-cols-2 gap-2">
                {STYLES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setTattooStyle(s.id)}
                    className={`p-3 rounded-xl border text-left flex flex-col gap-0.5 transition ${
                      tattooStyle === s.id
                        ? 'border-red-500 bg-red-600/20 text-red-200'
                        : 'border-white/5 bg-[#0b0f19] text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <span className="text-xs font-semibold">{s.label}</span>
                    <span className="text-[10px] text-slate-500 line-clamp-1">{s.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Body Placement */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Body Anatomy Placement
              </label>
              <div className="grid grid-cols-3 gap-2 bg-[#0b0f19] p-1 rounded-xl border border-white/10">
                {PLACEMENTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPlacement(p.id)}
                    className={`py-1.5 text-xs font-medium rounded-lg transition ${
                      placement === p.id
                        ? 'bg-red-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Stencil Mode Toggle */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#0b0f19] border border-white/10">
              <div className="flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-red-400" />
                <div>
                  <span className="text-xs text-slate-200 font-medium block">Thermal Printer Stencil Mode</span>
                  <span className="text-[10px] text-slate-500">Pure high-contrast black lineart for carbon transfer paper</span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={stencilMode}
                onChange={(e) => setStencilMode(e.target.checked)}
                className="h-4 w-4 accent-red-500 rounded cursor-pointer"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-red-600 via-rose-600 to-neutral-900 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-red-600/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Inking Design...
                </>
              ) : (
                <>
                  <PenTool className="w-4 h-4" />
                  Generate Tattoo Flash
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
                  <div className="w-16 h-16 rounded-full border-4 border-red-500/20 border-t-red-500 animate-spin" />
                  <PenTool className="w-6 h-6 text-red-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Synthesizing Tattoo Flash</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Rendering line weight contours and shading matrices...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <PenTool className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">Flash Sheet Ready</h3>
                <p className="text-xs text-slate-500">
                  Type your concept and choose an ink style to generate tattoo artwork or thermal transfer stencils.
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
                <div className="relative rounded-xl overflow-hidden border border-white/15 bg-white flex items-center justify-center shadow-2xl p-4">
                  <img
                    src={result.tattoo_url}
                    alt="Tattoo Design"
                    className="w-full max-h-[460px] object-contain"
                  />
                </div>

                {/* Metadata & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0f19] border border-white/10 text-xs">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-red-400" />
                      {result.inference_time_ms}ms
                    </span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.tattoo_style.replace('_', ' ')}</span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.body_placement}</span>
                    {result.stencil_mode && (
                      <span className="text-red-400 font-semibold">&bull; Thermal Stencil Ready</span>
                    )}
                  </div>

                  <a
                    href={result.tattoo_url}
                    download="tattoo_flash_design.png"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-medium transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Flash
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
