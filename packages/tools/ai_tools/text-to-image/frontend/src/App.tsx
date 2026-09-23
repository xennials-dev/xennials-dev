import React, { useState } from 'react';
import { 
  Sparkles, 
  Image as ImageIcon, 
  Download, 
  Copy, 
  RefreshCw, 
  Sliders, 
  Check, 
  AlertCircle,
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { AspectRatio, StylePreset, GenerationResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('blurry, low quality, distorted, watermark');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [stylePreset, setStylePreset] = useState<StylePreset>('cinematic');
  const [enhancePrompt, setEnhancePrompt] = useState(true);
  const [steps, setSteps] = useState(25);
  const [guidanceScale, setGuidanceScale] = useState(7.5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_BASE}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          negative_prompt: negativePrompt,
          aspect_ratio: aspectRatio,
          style_preset: stylePreset,
          enhance_prompt: enhancePrompt,
          steps,
          guidance_scale: guidanceScale
        })
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({ detail: 'Generation failed' }));
        throw new Error(data.detail || 'Failed to generate image');
      }

      const data: GenerationResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred during generation');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyPrompt = () => {
    if (result?.enhanced_prompt) {
      navigator.clipboard.writeText(result.enhanced_prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Header Bar */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-xl px-6 py-4 sticky top-0 z-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-0.5 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <ImageIcon className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
              Text to Image Generator
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                AIR-GAPPED LOCAL
              </span>
            </h1>
            <p className="text-xs text-slate-400">Xennials Autonomous Neural Suite</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="w-4 h-4" /> 100% On-Premise
          </span>
          <span className="hidden sm:inline">&bull;</span>
          <span className="hidden sm:flex items-center gap-1">
            <Cpu className="w-4 h-4 text-indigo-400" /> Ollama / Diffusers
          </span>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-8">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handleGenerate} className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl space-y-5">
            {/* Prompt Input */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2 flex items-center justify-between">
                <span>Prompt</span>
                <span className="text-indigo-400 font-sans font-normal lowercase text-[11px]">Describe scene, subject, textures</span>
              </label>
              <textarea
                rows={4}
                required
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A high-tech cybernetic female warrior in obsidian armor standing in Kyoto rain, cinematic lighting, neon reflections, 8k..."
                className="w-full bg-slate-950/90 border border-slate-800 rounded-xl p-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            {/* Style Presets */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">Style Preset</label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {(['cinematic', 'photorealistic', 'cyberpunk', 'anime', 'oil_painting', '3d_render'] as StylePreset[]).map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setStylePreset(style)}
                    className={`py-2 px-2.5 rounded-xl border text-center font-medium capitalize transition-all ${
                      stylePreset === style
                        ? 'bg-indigo-600/30 border-indigo-500 text-white shadow-md shadow-indigo-500/20'
                        : 'bg-slate-950/60 border-slate-800/80 text-slate-400 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    {style.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">Aspect Ratio</label>
              <div className="grid grid-cols-4 gap-2 text-xs font-mono">
                {(['1:1', '16:9', '9:16', '4:3'] as AspectRatio[]).map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspectRatio(ratio)}
                    className={`py-2 rounded-xl border text-center transition-all ${
                      aspectRatio === ratio
                        ? 'bg-purple-600/30 border-purple-500 text-white'
                        : 'bg-slate-950/60 border-slate-800/80 text-slate-400 hover:text-white'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-xs text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Ollama Prompt Enrichment
              </span>
              <button
                type="button"
                onClick={() => setEnhancePrompt(!enhancePrompt)}
                className={`w-11 h-6 rounded-full transition-colors relative ${enhancePrompt ? 'bg-indigo-600' : 'bg-slate-800'}`}
              >
                <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${enhancePrompt ? 'left-6' : 'left-1'}`} />
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-95 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Image...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Image</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Preview Output Column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl flex-1 flex flex-col justify-between">
            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-xs flex items-center gap-2 mb-4">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Display Area */}
            <div className="flex-1 min-h-[420px] rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-center relative overflow-hidden group">
              {loading ? (
                <div className="flex flex-col items-center gap-3 text-slate-400">
                  <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs font-mono tracking-wider">GENERATING LOCAL TENSORS...</span>
                </div>
              ) : result ? (
                <img
                  src={result.image_url}
                  alt={result.original_prompt}
                  className="w-full h-full object-contain max-h-[560px]"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-slate-500 text-center px-4">
                  <ImageIcon className="w-12 h-12 stroke-[1.2]" />
                  <p className="text-sm font-medium text-slate-400">No image generated yet</p>
                  <p className="text-xs max-w-xs">Enter a description on the left and trigger local synthesis.</p>
                </div>
              )}
            </div>

            {/* Metadata and Actions */}
            {result && (
              <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs text-slate-400 font-mono">
                    <span>{result.dimensions.width}x{result.dimensions.height}</span> &bull; <span>{result.inference_time_ms}ms</span> &bull; <span className="capitalize">{result.style_preset}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleCopyPrompt}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-colors"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy Prompt'}</span>
                    </button>
                    <a
                      href={result.image_url}
                      download={`xennials-gen-${Date.now()}.png`}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono flex items-center gap-1.5 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                </div>
                <p className="text-xs text-slate-400 bg-slate-950/60 p-2.5 rounded-lg font-mono border border-slate-800/80">
                  <span className="text-indigo-400 font-semibold">Active Prompt:</span> {result.enhanced_prompt}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
