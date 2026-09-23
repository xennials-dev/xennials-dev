import React, { useState, useRef } from 'react';
import { Upload, Search, Copy, Check, Sparkles, Sliders, RefreshCw, ShieldCheck, Clock, Tag, FileText } from 'lucide-react';
import { PromptFlavor, ImageToPromptResponse } from './types';

const FLAVORS: { id: PromptFlavor; label: string; desc: string }[] = [
  { id: 'sdxl_tokens', label: 'SDXL / Midjourney Keywords', desc: 'Weighted comma-separated art keywords and styles' },
  { id: 'detailed', label: 'Rich Natural Language', desc: 'Narrative scene breakdown with lighting & optics' },
  { id: 'anime_tags', label: 'Anime / Booru Tags', desc: 'Danbooru tags for anime models' },
  { id: 'compact', label: 'Compact Concept', desc: 'Concise, high-impact prompt under 20 words' },
];

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [flavor, setFlavor] = useState<PromptFlavor>('sdxl_tokens');
  const [includeNegative, setIncludeNegative] = useState(true);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ImageToPromptResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedNegative, setCopiedNegative] = useState(false);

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

  const handleInterrogate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) {
      setError('Please upload an image to interrogate.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8005/api/interrogate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image,
          flavor,
          include_negative: includeNegative
        })
      });

      if (!response.ok) {
        throw new Error(`Interrogation failed with HTTP status ${response.status}`);
      }

      const data: ImageToPromptResponse = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local vision interrogator.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, isNegative = false) => {
    navigator.clipboard.writeText(text);
    if (isNegative) {
      setCopiedNegative(true);
      setTimeout(() => setCopiedNegative(false), 2000);
    } else {
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Search className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-amber-200 to-rose-400 bg-clip-text text-transparent">
              Image to Prompt Interrogator
            </h1>
            <p className="text-xs text-slate-400">Tool #6 &bull; Xennials Local AI Studio</p>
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
          <form onSubmit={handleInterrogate} className="flex flex-col gap-5">
            {/* Image Ingestion */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Image to Interrogate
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
                    <Upload className="w-4 h-4" /> Change Image
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-white/10 hover:border-amber-500/50 rounded-xl p-8 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#0b0f19] transition"
                >
                  <Upload className="w-6 h-6 text-slate-400" />
                  <p className="text-xs font-medium text-slate-300">Click or Drag & Drop image</p>
                  <p className="text-[11px] text-slate-500">Extracts prompts from artwork, photos & renders</p>
                </div>
              )}
            </div>

            {/* Flavors */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Output Format
              </label>
              <div className="grid grid-cols-1 gap-2">
                {FLAVORS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFlavor(f.id)}
                    className={`p-3 rounded-xl border text-left flex flex-col gap-0.5 transition ${
                      flavor === f.id
                        ? 'bg-amber-600/20 border-amber-500 text-amber-200'
                        : 'bg-[#0b0f19] border-white/5 text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <span className="text-xs font-semibold">{f.label}</span>
                    <span className="text-[11px] text-slate-500">{f.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Negative Prompt Toggle */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#0b0f19] border border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="text-xs text-slate-300 font-medium">Generate Tailored Negative Prompt</span>
              </div>
              <input
                type="checkbox"
                checked={includeNegative}
                onChange={(e) => setIncludeNegative(e.target.checked)}
                className="h-4 w-4 accent-amber-500 rounded cursor-pointer"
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
                  Interrogating Visual Latents...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  Extract Prompts & Tags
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
                  <Search className="w-6 h-6 text-amber-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Vision Model Interrogation</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Executing CLIP / LLaVA image embeddings and token clustering...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <FileText className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">Ready to Reverse-Engineer</h3>
                <p className="text-xs text-slate-500">
                  Upload an image on the left and select your desired format to extract high-fidelity prompts.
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
              <div className="w-full flex flex-col gap-5">
                {/* Main Prompt Card */}
                <div className="p-5 rounded-xl bg-[#0b0f19] border border-white/10 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Extracted Prompt
                    </span>
                    <button
                      onClick={() => copyToClipboard(result.prompt)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition"
                    >
                      {copiedPrompt ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedPrompt ? 'Copied!' : 'Copy Prompt'}
                    </button>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed font-mono select-all bg-black/40 p-3 rounded-lg border border-white/5">
                    {result.prompt}
                  </p>
                </div>

                {/* Key Tokens / Tags */}
                {result.tokens && result.tokens.length > 0 && (
                  <div className="p-4 rounded-xl bg-[#0b0f19] border border-white/10 flex flex-col gap-2.5">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5" /> Key Style Tokens
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {result.tokens.map((token, i) => (
                        <button
                          key={i}
                          onClick={() => copyToClipboard(token)}
                          className="text-xs px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 transition flex items-center gap-1"
                        >
                          {token}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Negative Prompt Card */}
                {result.negative_prompt && (
                  <div className="p-4 rounded-xl bg-[#0b0f19] border border-white/10 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-rose-400 uppercase tracking-wider">
                        Recommended Negative Prompt
                      </span>
                      <button
                        onClick={() => copyToClipboard(result.negative_prompt, true)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition"
                      >
                        {copiedNegative ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedNegative ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                    <p className="text-xs text-slate-400 font-mono select-all bg-black/40 p-2.5 rounded-lg border border-white/5">
                      {result.negative_prompt}
                    </p>
                  </div>
                )}

                {/* Footer metadata */}
                <div className="flex items-center justify-between px-2 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    Interrogated in {result.inference_time_ms}ms
                  </span>
                  <span>Local Vision Model Active</span>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
