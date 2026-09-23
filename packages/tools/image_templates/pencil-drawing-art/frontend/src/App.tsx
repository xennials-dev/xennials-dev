import React, { useState } from 'react';
import { 
  Pencil, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  FileText, 
  Contrast, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';
import { PencilMedium, PaperTexture, ContrastLevel, PencilSketchResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8019';

export function App() {
  const [prompt, setPrompt] = useState<string>('intense portrait of an elderly bearded sea captain with weathered facial wrinkles');
  const [medium, setMedium] = useState<PencilMedium>('soft_graphite');
  const [paper, setPaper] = useState<PaperTexture>('toned_parchment');
  const [contrastLevel, setContrastLevel] = useState<ContrastLevel>('balanced');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<PencilSketchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const mediums: { id: PencilMedium; label: string; desc: string; icon: string }[] = [
    { id: 'soft_graphite', label: '6B Soft Graphite', desc: 'Deep graphite luster & blended tortillon tones', icon: '✏️' },
    { id: 'charcoal_smudge', label: 'Willow Charcoal', desc: 'Dramatic chiaroscuro & velvety smudged blacks', icon: '🖤' },
    { id: 'fine_hatch', label: '2H Architectural Hatch', desc: 'Precision fine-line Da Vinci cross-hatching', icon: '📐' },
    { id: 'sepia_conte', label: 'Sepia Conté Crayon', desc: 'French academic warm reddish-brown chalk', icon: '📜' },
    { id: 'colored_pencil', label: 'Prismacolor Wax', desc: 'Layered burnished colored pencil rendering', icon: '🎨' },
  ];

  const papers: { id: PaperTexture; label: string }[] = [
    { id: 'toned_parchment', label: 'Toned Tan Parchment' },
    { id: 'cold_press', label: 'Cold-Press Cotton Rag' },
    { id: 'bristol_board', label: 'Smooth Bristol Board' },
    { id: 'kraft_paper', label: 'Vintage Brown Kraft' },
  ];

  const contrastLevels: { id: ContrastLevel; label: string }[] = [
    { id: 'subtle_soft', label: 'Subtle / Soft' },
    { id: 'balanced', label: 'Balanced Midtones' },
    { id: 'high_chiaroscuro', label: 'High Chiaroscuro' },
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
          medium,
          paper,
          contrast_level: contrastLevel,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: PencilSketchResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Failed connecting to sketch diffusion engine');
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
    link.download = `pencil-sketch-${medium}-${Date.now()}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-stone-100 flex flex-col font-sans selection:bg-amber-500/30">
      {/* Top Navbar */}
      <header className="border-b border-stone-800 bg-stone-950/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-stone-600 via-amber-700 to-amber-500 flex items-center justify-center shadow-lg shadow-amber-900/20">
            <Pencil className="w-5 h-5 text-amber-100" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Pencil Drawing Art Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-stone-400">Authentic Graphite, Charcoal & Cross-Hatch Sketch Synthesizer</p>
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
          <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-6 backdrop-blur-sm space-y-6 shadow-xl">
            {/* Prompt Section */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-200 flex justify-between items-center">
                <span>Subject or Scene Description</span>
                <button 
                  onClick={handleCopyPrompt}
                  className="text-xs text-stone-400 hover:text-amber-400 flex items-center gap-1 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </label>
              <textarea 
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe portrait, anatomical study, still life, or architectural landscape..."
                className="w-full bg-stone-950/80 border border-stone-700/80 rounded-xl p-3.5 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition resize-none"
              />
            </div>

            {/* Medium Selection */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-stone-200 flex items-center gap-2">
                <Pencil className="w-4 h-4 text-amber-400" />
                <span>Pencil & Drawing Medium</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {mediums.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMedium(m.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      medium === m.id 
                        ? 'bg-amber-500/10 border-amber-500/60 shadow-md shadow-amber-500/10 text-white' 
                        : 'bg-stone-950/40 border-stone-800 text-stone-400 hover:bg-stone-800/40 hover:text-stone-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{m.icon}</span>
                      <div>
                        <div className="text-sm font-medium">{m.label}</div>
                        <div className="text-xs text-stone-500">{m.desc}</div>
                      </div>
                    </div>
                    {medium === m.id && <div className="w-2 h-2 rounded-full bg-amber-400 shadow-sm shadow-amber-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Paper Selection */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-200 flex items-center gap-2">
                <FileText className="w-4 h-4 text-stone-400" />
                <span>Paper Texture & Tone</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {papers.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPaper(p.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border text-center transition ${
                      paper === p.id
                        ? 'bg-amber-600/20 border-amber-500 text-amber-300'
                        : 'bg-stone-950/40 border-stone-800 text-stone-400 hover:bg-stone-800/40'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contrast Level */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-200 flex items-center gap-2">
                <Contrast className="w-4 h-4 text-stone-400" />
                <span>Tonal Contrast</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {contrastLevels.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setContrastLevel(c.id)}
                    className={`py-2 rounded-lg text-xs font-medium border text-center transition ${
                      contrastLevel === c.id
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                        : 'bg-stone-950/40 border-stone-800 text-stone-400 hover:bg-stone-800'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-600 via-stone-600 to-amber-700 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-amber-900/30 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Sketching Graphite Strokes...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Pencil Drawing
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 bg-stone-900/60 border border-stone-800 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-stone-800 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-sm font-semibold text-stone-300">Sketch Easel</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 text-xs font-semibold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Download Sketch
                </button>
              )}
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm flex items-center gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex-1 flex items-center justify-center min-h-[400px] bg-stone-950/70 rounded-xl border border-stone-800 p-6 relative overflow-hidden">
              {loading ? (
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-xl bg-amber-500/20 animate-ping" />
                    <div className="relative w-16 h-16 rounded-xl bg-stone-800 border border-stone-700 flex items-center justify-center text-amber-400">
                      <Pencil className="w-8 h-8 animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-stone-400">Shading cross-hatch contours & smudging charcoal...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-4 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Generated pencil sketch"
                    className="max-h-[480px] w-auto rounded-lg shadow-2xl border border-stone-700/60"
                  />
                  <div className="text-center px-4 max-w-md">
                    <p className="text-xs text-stone-400 italic">"{result.prompt}"</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-center mx-auto text-stone-600">
                    <Pencil className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-stone-300">Ready to Sketch</h3>
                  <p className="text-xs text-stone-500">
                    Select a pencil grade, textured paper medium, and contrast level to generate authentic fine-art sketches locally.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Metadata */}
            {result && (
              <div className="mt-6 pt-4 border-t border-stone-800 flex flex-wrap items-center justify-between text-xs text-stone-500 gap-4">
                <div className="flex items-center gap-4">
                  <span>Engine: <strong className="text-stone-300 font-mono">{result.engine}</strong></span>
                  <span>Render Time: <strong className="text-stone-300 font-mono">{result.inference_time_ms}ms</strong></span>
                  <span>Medium: <strong className="text-stone-300 font-mono">{result.medium}</strong></span>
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
