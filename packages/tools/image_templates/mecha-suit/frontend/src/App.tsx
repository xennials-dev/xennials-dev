import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Zap, 
  Crosshair, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';
import { MechaFramework, EnergyCore, ArmorFinish, MechaSuitResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8022';

export function App() {
  const [prompt, setPrompt] = useState<string>('high-mobility strike gundam with dual plasma beam rifles and radiant aerodynamic wing boosters');
  const [framework, setFramework] = useState<MechaFramework>('aerial_striker');
  const [energyCore, setEnergyCore] = useState<EnergyCore>('plasma_cyan');
  const [finish, setFinish] = useState<ArmorFinish>('battle_weathered');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<MechaSuitResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const frameworks: { id: MechaFramework; label: string; desc: string; icon: string }[] = [
    { id: 'aerial_striker', label: 'Aerial Striker', desc: 'Wing binders, vernier thrusters & beam sabers', icon: '✈️' },
    { id: 'heavy_siege', label: 'Heavy Siege Titan', desc: 'Colossal dual shoulder railguns & reactive plating', icon: '🛡️' },
    { id: 'stealth_exo', label: 'Stealth Exosuit', desc: 'Form-fitting nanosuit with neural link visor', icon: '👤' },
    { id: 'biomech_eva', label: 'Biomechanical Eva', desc: 'Slender organic muscle fibers & agile frame', icon: '🧬' },
    { id: 'tactical_core', label: 'Armored Core Tactical', desc: 'Modular military missile pods & cockpit armor', icon: '🤖' },
  ];

  const energyCores: { id: EnergyCore; label: string; color: string }[] = [
    { id: 'plasma_cyan', label: 'Plasma Cyan', color: '#06b6d4' },
    { id: 'fusion_gold', label: 'Fusion Gold', color: '#eab308' },
    { id: 'darkmatter_violet', label: 'Dark Matter Void', color: '#a855f7' },
    { id: 'crimson_overcharge', label: 'Crimson Overcharge', color: '#ef4444' },
  ];

  const finishes: { id: ArmorFinish; label: string }[] = [
    { id: 'battle_weathered', label: 'Scorched & Weathered' },
    { id: 'factory_pristine', label: 'Polished Factory Chrome' },
    { id: 'stealth_matte', label: 'Tactical Matte Black' },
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
          framework,
          energy_core: energyCore,
          finish,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: MechaSuitResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error communicating with mecha forge engine');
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
    link.download = `mecha-${framework}-${Date.now()}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#050713] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30">
      {/* Top Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Mecha Suit Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-slate-400">Futuristic Robotic Exoskeleton & Combat Mecha Synthesizer</p>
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
                <span>Loadout & Armor Description</span>
                <button 
                  onClick={handleCopyPrompt}
                  className="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </label>
              <textarea 
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe chassis silhouette, weapons, thruster plumes, or combat visor..."
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl p-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition resize-none"
              />
            </div>

            {/* Framework Archetype */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-cyan-400" />
                <span>Mecha Chassis Framework</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {frameworks.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFramework(f.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      framework === f.id 
                        ? 'bg-cyan-500/10 border-cyan-500/60 shadow-md shadow-cyan-500/10 text-white' 
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{f.icon}</span>
                      <div>
                        <div className="text-sm font-medium">{f.label}</div>
                        <div className="text-xs text-slate-500">{f.desc}</div>
                      </div>
                    </div>
                    {framework === f.id && <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-sm shadow-cyan-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Energy Core Selector */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Energy Arc Core</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {energyCores.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setEnergyCore(c.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border text-left transition ${
                      energyCore === c.id
                        ? 'bg-slate-800 border-slate-600 text-white shadow-sm'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: c.color }} />
                    <span className="truncate">{c.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Armor Finish */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200">Armor Finish</label>
              <div className="grid grid-cols-3 gap-2">
                {finishes.map((fn) => (
                  <button
                    key={fn.id}
                    onClick={() => setFinish(fn.id)}
                    className={`py-2 rounded-lg text-xs font-medium border text-center transition ${
                      finish === fn.id
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    {fn.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Forging Mecha Chassis...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Deploy Mecha Design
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
                <span className="text-sm font-semibold text-slate-300">Mecha Hangar Bay</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Download Blueprint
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
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white">
                      <Bot className="w-8 h-8 animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-slate-400">Calibrating energy core & hard-surface armor plating...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-4 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Generated mecha suit"
                    className="max-h-[460px] w-auto rounded-xl shadow-2xl border border-slate-800"
                  />
                  <div className="text-center px-4 max-w-md">
                    <p className="text-xs text-slate-400 italic">"{result.prompt}"</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-center mx-auto text-slate-600">
                    <Bot className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready for Deployment</h3>
                  <p className="text-xs text-slate-500">
                    Select a chassis class, core power reactor, and armor finish to synthesize high-detail mecha concepts locally.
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
                  <span>Core: <strong className="font-mono" style={{ color: result.core_color }}>{result.energy_core}</strong></span>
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
