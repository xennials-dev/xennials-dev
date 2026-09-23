import React, { useState } from 'react';
import { 
  Palette, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Maximize2, 
  Layers, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';
import { IllustrationGenre, IllustrationPalette, AspectRatio, IllustrationResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8025';

export function App() {
  const [prompt, setPrompt] = useState<string>('modern startup team brainstorming around a holographic dashboard with charts and geometric shapes');
  const [genre, setGenre] = useState<IllustrationGenre>('tech_vector');
  const [palette, setPalette] = useState<IllustrationPalette>('vibrant_tech');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<IllustrationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const genres: { id: IllustrationGenre; label: string; desc: string; icon: string }[] = [
    { id: 'tech_vector', label: 'Tech Corporate Vector', desc: 'Notion/Stripe flat geometric modern style', icon: '💻' },
    { id: 'editorial_mag', label: 'Editorial Magazine', desc: 'Sophisticated New Yorker style conceptual art', icon: '📰' },
    { id: 'children_storybook', label: 'Storybook Whimsy', desc: 'Warm cozy watercolor gouache storytelling', icon: '📖' },
    { id: 'risograph_grain', label: 'Risograph Print Grain', desc: 'Overlapping translucent halftone screenprint', icon: '🖨️' },
    { id: 'gouache_textured', label: 'Textured Gouache', desc: 'Visible bristle strokes & organic matte pigment', icon: '🎨' },
  ];

  const palettes: { id: IllustrationPalette; label: string; colors: string[] }[] = [
    { id: 'vibrant_tech', label: 'Vibrant Tech Indigo & Cyan', colors: ['#6366f1', '#06b6d4', '#f43f5e'] },
    { id: 'warm_pastel', label: 'Warm Pastel Sunset', colors: ['#f59e0b', '#fb7185', '#38bdf8'] },
    { id: 'earthy_forest', label: 'Earthy Forest & Olive', colors: ['#15803d', '#84cc16', '#a16207'] },
    { id: 'mono_noir', label: 'Minimalist Noir Slate', colors: ['#e2e8f0', '#94a3b8', '#475569'] },
  ];

  const aspectRatios: { id: AspectRatio; label: string }[] = [
    { id: '16:9', label: '16:9 Hero' },
    { id: '1:1', label: '1:1 Square' },
    { id: '4:3', label: '4:3 Blog' },
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          genre,
          palette,
          aspect_ratio: aspectRatio,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: IllustrationResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Failed connecting to illustration synthesis engine');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!result?.image_url) return;
    const link = document.createElement('a');
    link.href = result.image_url;
    link.download = `illustration-${genre}-${Date.now()}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#070914] text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30">
      {/* Top Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Palette className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Illustration Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-slate-400">Professional Editorial, Vector & Storybook Art Synthesizer</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4" />
            <span>Air-Gapped & Private</span>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm space-y-6 shadow-xl">
            {/* Prompt Section */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex justify-between items-center">
                <span>Illustration Concept / Scene</span>
                <button 
                  onClick={handleCopyPrompt}
                  className="text-xs text-slate-400 hover:text-indigo-400 flex items-center gap-1 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </label>
              <textarea 
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe scene, character actions, visual metaphor, or landing page concept..."
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl p-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition resize-none"
              />
            </div>

            {/* Genre Presets */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                <span>Illustration Genre</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {genres.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setGenre(g.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      genre === g.id 
                        ? 'bg-indigo-500/10 border-indigo-500/60 shadow-md shadow-indigo-500/10 text-white' 
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{g.icon}</span>
                      <div>
                        <div className="text-sm font-medium">{g.label}</div>
                        <div className="text-xs text-slate-500">{g.desc}</div>
                      </div>
                    </div>
                    {genre === g.id && <div className="w-2 h-2 rounded-full bg-indigo-400 shadow-sm shadow-indigo-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Palette */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Palette className="w-4 h-4 text-pink-400" />
                <span>Color Palette</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {palettes.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPalette(p.id)}
                    className={`flex items-center gap-2 p-2.5 rounded-lg text-xs font-medium border text-left transition ${
                      palette === p.id
                        ? 'bg-slate-800 border-slate-600 text-white shadow-sm'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center -space-x-1">
                      {p.colors.map((c, i) => (
                        <div key={i} className="w-3.5 h-3.5 rounded-full border border-slate-900 shadow-sm" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                    <span className="truncate">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Maximize2 className="w-4 h-4 text-cyan-400" />
                <span>Aspect Ratio</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {aspectRatios.map((ar) => (
                  <button
                    key={ar.id}
                    onClick={() => setAspectRatio(ar.id)}
                    className={`py-2 rounded-lg text-xs font-medium border text-center transition ${
                      aspectRatio === ar.id
                        ? 'bg-indigo-500/20 border-indigo-400 text-indigo-300'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    {ar.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Synthesizing Illustration...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Illustration
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse" />
                <span className="text-sm font-semibold text-slate-300">Illustration Canvas</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 text-xs font-semibold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Download Artwork
                </button>
              )}
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm flex items-center gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex-1 flex items-center justify-center min-h-[400px] bg-slate-950/60 rounded-xl border border-slate-800/60 p-6 relative overflow-hidden">
              {loading ? (
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-xl bg-indigo-500/20 animate-ping" />
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white">
                      <Palette className="w-8 h-8 animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-slate-400">Rendering visual composition & palette harmonies...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-4 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Generated illustration"
                    className="max-h-[460px] w-auto rounded-xl shadow-2xl border border-slate-800"
                  />
                  <div className="text-center px-4 max-w-md">
                    <p className="text-xs text-slate-400 italic">"{result.prompt}"</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-center mx-auto text-slate-600">
                    <Palette className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Illustrate</h3>
                  <p className="text-xs text-slate-500">
                    Choose an editorial or tech style and color harmony to synthesize clean web illustrations on local hardware.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Metadata */}
            {result && (
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-4">
                <div className="flex items-center gap-4">
                  <span>Engine: <strong className="text-slate-300 font-mono">{result.engine}</strong></span>
                  <span>Render Time: <strong className="text-slate-300 font-mono">{result.inference_time_ms}ms</strong></span>
                  <span>Ratio: <strong className="text-slate-300 font-mono">{result.aspect_ratio}</strong></span>
                </div>
                <span className="text-emerald-400">● 100% On-Device</span>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
export default App;
