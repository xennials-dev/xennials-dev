import React, { useState, useRef } from 'react';
import { Upload, Sparkles, Layers, Sliders, Download, RefreshCw, Plus, X, ShieldCheck, Clock, Image as ImageIcon } from 'lucide-react';
import { BlendMode, MultiImagesResponse } from './types';

const BLEND_MODES: { id: BlendMode; label: string; desc: string }[] = [
  { id: 'style_transfer', label: 'Style Transfer', desc: 'Apply palette, textures & lighting to base structure' },
  { id: 'subject_swap', label: 'Subject Swap', desc: 'Transplant reference subject into base environment' },
  { id: 'latent_merge', label: 'Latent Merge', desc: 'Harmonious hybrid fusion of features' },
];

export default function App() {
  const [primaryImage, setPrimaryImage] = useState<string | null>(null);
  const [references, setReferences] = useState<{ id: string; url: string; weight: number }[]>([]);
  const [blendMode, setBlendMode] = useState<BlendMode>('style_transfer');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MultiImagesResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const primaryInputRef = useRef<HTMLInputElement>(null);
  const refInputRef = useRef<HTMLInputElement>(null);

  const handlePrimaryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPrimaryImage(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleReferenceUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (references.length >= 3) {
      setError('Maximum 3 reference images supported.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setReferences([...references, { id: Math.random().toString(), url: ev.target?.result as string, weight: 0.75 }]);
    };
    reader.readAsDataURL(file);
  };

  const removeReference = (id: string) => {
    setReferences(references.filter((r) => r.id !== id));
  };

  const updateWeight = (id: string, weight: number) => {
    setReferences(references.map((r) => (r.id === id ? { ...r, weight } : r)));
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!primaryImage) {
      setError('Please upload a primary base image.');
      return;
    }
    if (!prompt.trim()) {
      setError('Please enter a composition prompt.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8003/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          primary_image: primaryImage,
          reference_images: references.map((r) => r.url),
          reference_weights: references.map((r) => r.weight),
          blend_mode: blendMode,
          prompt
        })
      });

      if (!response.ok) {
        throw new Error(`Generation failed with HTTP status ${response.status}`);
      }

      const data: MultiImagesResponse = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local IP-Adapter engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-purple-500 to-amber-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Layers className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-purple-200 to-amber-400 bg-clip-text text-transparent">
              Multi Images to Image Synthesizer
            </h1>
            <p className="text-xs text-slate-400">Tool #4 &bull; Xennials Local AI Studio</p>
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
            {/* Primary Base Image */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Primary Structural Image
              </label>
              <input
                type="file"
                ref={primaryInputRef}
                onChange={handlePrimaryUpload}
                accept="image/*"
                className="hidden"
              />
              {primaryImage ? (
                <div className="relative group rounded-xl overflow-hidden border border-white/10 h-36 flex items-center justify-center bg-black/40">
                  <img src={primaryImage} alt="Primary Base" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => primaryInputRef.current?.click()}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs font-semibold text-white transition gap-2"
                  >
                    <Upload className="w-4 h-4" /> Replace Primary
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => primaryInputRef.current?.click()}
                  className="border-2 border-dashed border-white/10 hover:border-purple-500/50 rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#0b0f19] transition"
                >
                  <Upload className="w-5 h-5 text-slate-400" />
                  <span className="text-xs text-slate-300 font-medium">Select Base Structural Image</span>
                </div>
              )}
            </div>

            {/* Reference Images */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Style & Context References ({references.length}/3)
                </label>
                {references.length < 3 && (
                  <button
                    type="button"
                    onClick={() => refInputRef.current?.click()}
                    className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Ref
                  </button>
                )}
              </div>
              <input
                type="file"
                ref={refInputRef}
                onChange={handleReferenceUpload}
                accept="image/*"
                className="hidden"
              />

              {references.length === 0 ? (
                <p className="text-xs text-slate-500 italic p-3 bg-[#0b0f19] rounded-xl border border-white/5">
                  No references added yet. Add reference images to guide style, color or character.
                </p>
              ) : (
                <div className="flex flex-col gap-2">
                  {references.map((ref, idx) => (
                    <div key={ref.id} className="flex items-center gap-3 p-2 bg-[#0b0f19] rounded-xl border border-white/10">
                      <img src={ref.url} alt="Ref" className="w-12 h-12 rounded-lg object-cover border border-white/10" />
                      <div className="flex-1">
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-slate-300 font-medium">Reference #{idx + 1} Weight</span>
                          <span className="text-purple-400 font-mono">{Math.round(ref.weight * 100)}%</span>
                        </div>
                        <input
                          type="range"
                          min="0.1"
                          max="1.0"
                          step="0.05"
                          value={ref.weight}
                          onChange={(e) => updateWeight(ref.id, Number(e.target.value))}
                          className="w-full accent-purple-500 h-1.5 bg-white/10 rounded cursor-pointer"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeReference(ref.id)}
                        className="p-1 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Blend Mode */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Fusion Mode
              </label>
              <div className="grid grid-cols-1 gap-2">
                {BLEND_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setBlendMode(m.id)}
                    className={`p-3 rounded-xl border text-left flex flex-col gap-0.5 transition ${
                      blendMode === m.id
                        ? 'bg-purple-600/20 border-purple-500 text-purple-200'
                        : 'bg-[#0b0f19] border-white/5 text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <span className="text-xs font-semibold">{m.label}</span>
                    <span className="text-[11px] text-slate-500">{m.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Prompt */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Composition Prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Blend the lighting and color tone of reference into the base subject seamlessly..."
                className="w-full h-20 bg-[#0b0f19] border border-white/10 rounded-xl p-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none transition"
                required
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-purple-500 via-indigo-500 to-amber-500 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Synthesizing Multi-References...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Synthesize Image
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
                  <div className="w-16 h-16 rounded-full border-4 border-purple-500/20 border-t-purple-500 animate-spin" />
                  <Layers className="w-6 h-6 text-purple-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Executing IP-Adapter Cross-Attention</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Projecting multi-reference embeddings into shared latent space...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <Layers className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">Awaiting Reference Data</h3>
                <p className="text-xs text-slate-500">
                  Upload a primary base image and reference assets on the left, then click Synthesize Image.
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
                <div className="relative rounded-xl overflow-hidden border border-white/15 bg-black flex items-center justify-center shadow-2xl">
                  <img
                    src={result.result_image_url}
                    alt="Synthesized Output"
                    className="w-full max-h-[460px] object-contain"
                  />
                </div>

                {/* Metadata & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0f19] border border-white/10 text-xs">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-purple-400" />
                      {result.inference_time_ms}ms
                    </span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.blend_mode.replace('_', ' ')}</span>
                    <span>&bull;</span>
                    <span>{result.references_count} References</span>
                  </div>

                  <a
                    href={result.result_image_url}
                    download="multi_reference_synthesis.png"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-medium transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Image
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
