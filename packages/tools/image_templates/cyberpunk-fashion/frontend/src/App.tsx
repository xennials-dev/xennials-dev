import React, { useState } from 'react';
import { 
  Zap, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Flame, 
  CloudRain, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';
import { CyberpunkArchetype, NeonAccent, CyberAtmosphere, CyberpunkFashionResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8032';

export function App() {
  const [outfitConcept, setOutfitConcept] = useState<string>('armored oversized cybernetic trench coat with glowing cyan fiber optic collar and tactical chest rig');
  const [archetype, setArchetype] = useState<CyberpunkArchetype>('netrunner_trench');
  const [neonTrim, setNeonTrim] = useState<NeonAccent>('plasma_cyan');
  const [atmosphere, setAtmosphere] = useState<CyberAtmosphere>('rainy_neotokyo');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<CyberpunkFashionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const archetypes: { id: CyberpunkArchetype; label: string; desc: string; icon: string }[] = [
    { id: 'netrunner_trench', label: 'Netrunner Trench Coat', desc: 'Illuminated high collar, neural cables & ocular visor', icon: '🕶️' },
    { id: 'street_samurai', label: 'Street Samurai Techwear', desc: 'Carbon chestplate, katana harness & utility cargo', icon: '⚔️' },
    { id: 'holographic_idol', label: 'Holographic Pop Idol', desc: 'Translucent PVC jacket, neon piping & LED boots', icon: '✨' },
    { id: 'ripperdoc_tech', label: 'Ripperdoc Industrial', desc: 'Heavy leather workwear, surgical tools & HUD goggles', icon: '🦾' },
  ];

  const neonAccents: { id: NeonAccent; label: string; color: string }[] = [
    { id: 'plasma_cyan', label: 'Plasma Cyan LED', color: '#06b6d4' },
    { id: 'acid_yellow', label: 'Acid Neon Yellow', color: '#eab308' },
    { id: 'magenta_glitch', label: 'Magenta Cyber Glitch', color: '#ec4899' },
    { id: 'ultraviolet', label: 'Ultraviolet Violet', color: '#a855f7' },
  ];

  const atmospheres: { id: CyberAtmosphere; label: string }[] = [
    { id: 'rainy_neotokyo', label: 'Rainy Neo-Tokyo Asphalt' },
    { id: 'night_city_alley', label: 'Night City Alleyway' },
    { id: 'blade_runner_smog', label: 'Blade Runner Smog & Fog' },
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
          archetype,
          neon_trim: neonTrim,
          atmosphere,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: CyberpunkFashionResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error communicating with cyberpunk fashion engine');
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
    link.download = `cyberpunk-${archetype}-${Date.now()}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#05060f] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30">
      {/* Top Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-fuchsia-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Cyberpunk Fashion Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-slate-400">Futuristic Streetwear, Dystopian Techwear & Neon Apparel Synthesizer</p>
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
            {/* Concept Input */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex justify-between items-center">
                <span>Cyberpunk Outfit Concept</span>
                <button 
                  onClick={handleCopyPrompt}
                  className="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </label>
              <textarea 
                rows={3}
                value={outfitConcept}
                onChange={(e) => setOutfitConcept(e.target.value)}
                placeholder="Describe harness straps, high collars, holographic fabrics, or cybernetic implants..."
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl p-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition resize-none"
              />
            </div>

            {/* Archetype Selector */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Flame className="w-4 h-4 text-cyan-400" />
                <span>Cyberpunk Archetype</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {archetypes.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setArchetype(a.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      archetype === a.id 
                        ? 'bg-cyan-500/10 border-cyan-500/60 shadow-md shadow-cyan-500/10 text-white' 
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{a.icon}</span>
                      <div>
                        <div className="text-sm font-medium">{a.label}</div>
                        <div className="text-xs text-slate-500">{a.desc}</div>
                      </div>
                    </div>
                    {archetype === a.id && <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-sm shadow-cyan-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Neon Trim LED */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Zap className="w-4 h-4 text-pink-400" />
                <span>Fiber Optic / Neon Illumination</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {neonAccents.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => setNeonTrim(n.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border text-left transition ${
                      neonTrim === n.id
                        ? 'bg-slate-800 border-slate-600 text-white shadow-sm'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: n.color }} />
                    <span className="truncate">{n.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Atmosphere */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <CloudRain className="w-4 h-4 text-slate-400" />
                <span>Atmospheric Setting</span>
              </label>
              <div className="grid grid-cols-1 gap-2">
                {atmospheres.map((at) => (
                  <button
                    key={at.id}
                    onClick={() => setAtmosphere(at.id)}
                    className={`py-2 px-3 text-left rounded-lg text-xs font-medium border transition ${
                      atmosphere === at.id
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    {at.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !outfitConcept.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-500 via-fuchsia-600 to-indigo-600 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Rendering Neon Techwear...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Synthesize Cyber Fashion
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
                <div className="w-3 h-3 rounded-full bg-cyan-500 animate-pulse" />
                <span className="text-sm font-semibold text-slate-300">Runway Hologram Viewport</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Download Visual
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
                    <div className="absolute inset-0 rounded-xl bg-cyan-500/20 animate-ping" />
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-cyan-500 to-fuchsia-600 flex items-center justify-center text-white">
                      <Zap className="w-8 h-8 animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-slate-400">Simulating fiber-optic glows & rainy asphalt reflections...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-4 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Generated cyberpunk fashion"
                    className="max-h-[500px] w-auto rounded-xl shadow-2xl border border-slate-800"
                  />
                  <div className="text-center px-4 max-w-md">
                    <p className="text-xs text-slate-400 italic">"{result.outfit_concept}"</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-center mx-auto text-slate-600">
                    <Zap className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Jack In</h3>
                  <p className="text-xs text-slate-500">
                    Select a techwear archetype and neon accent trim to synthesize futuristic streetwear visuals on local hardware.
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
                  <span>Trim: <strong className="text-slate-300 font-mono">{result.neon_trim}</strong></span>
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
