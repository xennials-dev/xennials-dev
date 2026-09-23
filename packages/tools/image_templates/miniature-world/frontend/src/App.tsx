import React, { useState } from 'react';
import { 
  Globe2, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Compass, 
  Eye, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';
import { Biome, Atmosphere, MiniatureWorldResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8021';

export function App() {
  const [prompt, setPrompt] = useState<string>('tiny floating fantasy island with a cascading waterfall, miniature wooden watermill, and flowering bonsai trees');
  const [biome, setBiome] = useState<Biome>('floating_island');
  const [atmosphere, setAtmosphere] = useState<Atmosphere>('fireflies_twilight');
  const [tiltShift, setTiltShift] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<MiniatureWorldResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const biomes: { id: Biome; label: string; desc: string; icon: string }[] = [
    { id: 'floating_island', label: 'Floating Skyland', desc: 'Island in the clouds with waterfalls & stone bridge', icon: '☁️' },
    { id: 'glass_terrarium', label: 'Glass Terrarium', desc: 'Spherical jar biome with moss, pebbles & dewdrops', icon: '🔮' },
    { id: 'medieval_keep', label: 'Tiny Castle Keep', desc: 'Micro turrets, banners, and winding rock stairs', icon: '🏰' },
    { id: 'cyber_microblock', label: 'Cyberpunk Micro-Block', desc: 'Miniature skyscrapers, neon ads & tiny hovercars', icon: '🏙️' },
    { id: 'fairy_bonsai', label: 'Bonsai Fairy Village', desc: 'Living Japanese maple roots with carved doors', icon: '🌱' },
  ];

  const atmospheres: { id: Atmosphere; label: string }[] = [
    { id: 'fireflies_twilight', label: 'Twilight Fireflies' },
    { id: 'sunbeam_morning', label: 'Morning Sunbeams' },
    { id: 'bioluminescent_cave', label: 'Bioluminescent Cave' },
    { id: 'autumn_crisp', label: 'Crisp Golden Autumn' },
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
          biome,
          atmosphere,
          tilt_shift_blur: tiltShift,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: MiniatureWorldResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error connecting to miniature diorama engine');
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
    link.download = `miniature-${biome}-${Date.now()}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#070914] text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30">
      {/* Top Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Globe2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Miniature World Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-slate-400">Tilt-Shift Diorama, Floating Biome & Terrarium Synthesizer</p>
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
                <span>Diorama Scene Description</span>
                <button 
                  onClick={handleCopyPrompt}
                  className="text-xs text-slate-400 hover:text-emerald-400 flex items-center gap-1 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </label>
              <textarea 
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe micro structures, crystal caves, waterfalls, or tiny bonsai communities..."
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl p-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition resize-none"
              />
            </div>

            {/* Biome Presets */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Compass className="w-4 h-4 text-emerald-400" />
                <span>Miniature Biome</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {biomes.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setBiome(b.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      biome === b.id 
                        ? 'bg-emerald-500/10 border-emerald-500/60 shadow-md shadow-emerald-500/10 text-white' 
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{b.icon}</span>
                      <div>
                        <div className="text-sm font-medium">{b.label}</div>
                        <div className="text-xs text-slate-500">{b.desc}</div>
                      </div>
                    </div>
                    {biome === b.id && <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Atmosphere Presets */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200">Atmosphere & Lighting</label>
              <div className="grid grid-cols-2 gap-2">
                {atmospheres.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setAtmosphere(a.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border text-center transition ${
                      atmosphere === a.id
                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40'
                    }`}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tilt-Shift Toggle */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/50 border border-slate-800">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-emerald-400" />
                <span className="text-sm text-slate-200">Tilt-Shift Macro Blur</span>
              </div>
              <button 
                onClick={() => setTiltShift(!tiltShift)}
                className={`w-11 h-6 rounded-full transition-colors relative ${tiltShift ? 'bg-emerald-500' : 'bg-slate-800'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${tiltShift ? 'left-6' : 'left-1'}`} />
              </button>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Sculpting Miniature Diorama...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Miniature World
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
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-semibold text-slate-300">Diorama Pedestal</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-xs font-semibold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Download Diorama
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
                    <div className="absolute inset-0 rounded-xl bg-emerald-500/20 animate-ping" />
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-emerald-600 to-cyan-600 flex items-center justify-center text-white">
                      <Globe2 className="w-8 h-8 animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-slate-400">Rendering tilt-shift optics & floating strata...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-4 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Miniature world diorama"
                    className="max-h-[460px] w-auto rounded-xl shadow-2xl border border-slate-800"
                  />
                  <div className="text-center px-4 max-w-md">
                    <p className="text-xs text-slate-400 italic">"{result.prompt}"</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-center mx-auto text-slate-600">
                    <Globe2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Build</h3>
                  <p className="text-xs text-slate-500">
                    Create captivating floating skylands, terrariums, and tiny fantasy environments with authentic tilt-shift optics.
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
                  <span>Biome: <strong className="text-slate-300 font-mono">{result.biome}</strong></span>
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
