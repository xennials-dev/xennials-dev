import React, { useState } from 'react';
import { 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Scissors, 
  Palette, 
  Brush, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';
import { FashionSilhouette, SketchMedium, FabricPalette, FashionSketchResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8030';

export function App() {
  const [outfitConcept, setOutfitConcept] = useState<string>('haute couture red carpet gown with architectural pleated organza shoulders and a sweeping silk train');
  const [silhouette, setSilhouette] = useState<FashionSilhouette>('haute_couture');
  const [medium, setMedium] = useState<SketchMedium>('watercolor_wash');
  const [palette, setPalette] = useState<FabricPalette>('champagne_gold');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<FashionSketchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const silhouettes: { id: FashionSilhouette; label: string; desc: string; icon: string }[] = [
    { id: 'haute_couture', label: 'Haute Couture Gown', desc: '9-head elongated croquis, silk train & asymmetric cut', icon: '👗' },
    { id: 'cyber_techwear', label: 'Tokyo Cyber Techwear', desc: 'Modular cargo straps, shell jackets & utility pouches', icon: '🧥' },
    { id: 'tailored_suit', label: 'Milanese Power Suit', desc: 'Double-breasted razor lapels & wide pleated trousers', icon: '👔' },
    { id: 'boho_streetwear', label: 'Distressed Streetwear', desc: 'Oversized draped layers, chunky sneakers & raw denim', icon: '👟' },
    { id: 'avant_garde', label: 'Avant-Garde Sculpture', desc: 'Parametric 3D folds & ethereal translucent fabrics', icon: '✨' },
  ];

  const mediums: { id: SketchMedium; label: string }[] = [
    { id: 'watercolor_wash', label: 'Fluid Watercolor Wash' },
    { id: 'copic_marker', label: 'Copic Alcohol Marker' },
    { id: 'pencil_croquis', label: 'Graphite Gesture Croquis' },
  ];

  const palettes: { id: FabricPalette; label: string; colors: string[] }[] = [
    { id: 'champagne_gold', label: 'Champagne & Gold Leaf', colors: ['#78350f', '#f59e0b', '#fef08a'] },
    { id: 'obsidian_noir', label: 'Obsidian Noir & Crimson', colors: ['#09090b', '#3f3f46', '#f43f5e'] },
    { id: 'royal_emerald', label: 'Royal Emerald Velvet', colors: ['#064e3b', '#10b981', '#fbbf24'] },
    { id: 'iridescent_silver', label: 'Iridescent Silver Chrome', colors: ['#334155', '#94a3b8', '#38bdf8'] },
  ];

  const handleGenerate = async () => {
    if (!outfitConcept.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          outfit_concept: outfitConcept,
          silhouette,
          medium,
          palette,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: FashionSketchResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error communicating with fashion sketch engine');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(outfitConcept);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!result?.image_url) return;
    const link = document.createElement('a');
    link.href = result.image_url;
    link.download = `fashion-sketch-${silhouette}-${Date.now()}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#080709] text-zinc-100 flex flex-col font-sans selection:bg-amber-500/30">
      {/* Top Navbar */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-rose-500 to-purple-600 flex items-center justify-center shadow-lg shadow-amber-600/20">
            <Scissors className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Fashion Sketch Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-zinc-400">Haute Couture Runway Croquis & Apparel Concept Synthesizer</p>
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
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm space-y-6 shadow-xl">
            {/* Concept Input */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-200 flex justify-between items-center">
                <span>Outfit Concept & Fabric Drape</span>
                <button 
                  onClick={handleCopyPrompt}
                  className="text-xs text-zinc-400 hover:text-amber-400 flex items-center gap-1 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-zinc-400" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </label>
              <textarea 
                rows={3}
                value={outfitConcept}
                onChange={(e) => setOutfitConcept(e.target.value)}
                placeholder="Describe collar, pleats, textile texture, accessories, or footwear..."
                className="w-full bg-zinc-950/80 border border-zinc-700 rounded-xl p-3.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition resize-none"
              />
            </div>

            {/* Silhouette Presets */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                <Scissors className="w-4 h-4 text-amber-400" />
                <span>Fashion Silhouette</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {silhouettes.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSilhouette(s.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      silhouette === s.id 
                        ? 'bg-amber-500/15 border-amber-500/70 shadow-md shadow-amber-500/10 text-white' 
                        : 'bg-zinc-950/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800/40 hover:text-zinc-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{s.icon}</span>
                      <div>
                        <div className="text-sm font-medium">{s.label}</div>
                        <div className="text-xs text-zinc-500">{s.desc}</div>
                      </div>
                    </div>
                    {silhouette === s.id && <div className="w-2 h-2 rounded-full bg-amber-400 shadow-sm shadow-amber-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Medium & Fabric Palette */}
            <div className="space-y-3">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                  <Brush className="w-4 h-4 text-purple-400" />
                  <span>Illustration Medium</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {mediums.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setMedium(m.id)}
                      className={`py-2 px-1 text-center rounded-lg text-xs font-medium border truncate transition ${
                        medium === m.id
                          ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                          : 'bg-zinc-950/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                      }`}
                    >
                      {m.label.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                  <Palette className="w-4 h-4 text-pink-400" />
                  <span>Fabric Palette Harmony</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {palettes.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPalette(p.id)}
                      className={`flex items-center gap-2 p-2 rounded-lg text-xs font-medium border text-left transition ${
                        palette === p.id
                          ? 'bg-zinc-800 border-amber-500 text-white shadow-sm'
                          : 'bg-zinc-950/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800/40'
                      }`}
                    >
                      <div className="flex items-center -space-x-1">
                        {p.colors.map((c, i) => (
                          <div key={i} className="w-3.5 h-3.5 rounded-full border border-zinc-900 shadow-sm" style={{ backgroundColor: c }} />
                        ))}
                      </div>
                      <span className="truncate">{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !outfitConcept.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-600 via-rose-600 to-purple-600 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-amber-600/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Sketching Runway Croquis...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Fashion Croquis
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-sm font-semibold text-zinc-300">Designer Easel</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 text-xs font-semibold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Download Croquis
                </button>
              )}
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm flex items-center gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex-1 flex items-center justify-center min-h-[400px] bg-zinc-950/70 rounded-xl border border-zinc-800 p-6 relative overflow-hidden">
              {loading ? (
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-xl bg-amber-500/20 animate-ping" />
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-amber-600 to-purple-600 flex items-center justify-center text-white">
                      <Scissors className="w-8 h-8 animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-zinc-400">Draping couture fabrics & sketching elongated silhouettes...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-4 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Generated fashion sketch"
                    className="max-h-[500px] w-auto rounded-xl shadow-2xl border border-zinc-800"
                  />
                  <div className="text-center px-4 max-w-md">
                    <p className="text-xs text-zinc-400 italic">"{result.outfit_concept}"</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-600">
                    <Scissors className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-300">Ready to Design</h3>
                  <p className="text-xs text-zinc-500">
                    Select a runway silhouette, medium, and fabric palette to synthesize professional fashion sketches locally.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Metadata */}
            {result && (
              <div className="mt-6 pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between text-xs text-zinc-500 gap-4">
                <div className="flex items-center gap-4">
                  <span>Engine: <strong className="text-zinc-300 font-mono">{result.engine}</strong></span>
                  <span>Render Time: <strong className="text-zinc-300 font-mono">{result.inference_time_ms}ms</strong></span>
                  <span>Silhouette: <strong className="text-zinc-300 font-mono">{result.silhouette}</strong></span>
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
