import React, { useState } from 'react';
import { 
  Heart, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Smile, 
  Palette, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';
import { AnimeArchetype, HairStyle, Expression, AnimeArtResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8023';

export function App() {
  const [prompt, setPrompt] = useState<string>('cute magical anime girl with starry eyes holding a glowing pastel star wand in a magical girl transformation');
  const [archetype, setArchetype] = useState<AnimeArchetype>('magical_girl');
  const [hairStyle, setHairStyle] = useState<HairStyle>('sakura_pink');
  const [expression, setExpression] = useState<Expression>('sparkle_smile');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<AnimeArtResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const archetypes: { id: AnimeArchetype; label: string; desc: string; icon: string }[] = [
    { id: 'magical_girl', label: 'Magical Girl', desc: 'Star wand, ribbon frills & transformation sparkles', icon: '⭐' },
    { id: 'neko_maid', label: 'Neko Maid', desc: 'Fluffy cat ears with ribbon bells & gentle blush', icon: '🐾' },
    { id: 'school_slice_of_life', label: 'Cheerful Schoolgirl', desc: 'Sailor uniform, red bow & cherry blossoms', icon: '🌸' },
    { id: 'fantasy_mage', label: 'Fantasy Apprentice', desc: 'Oversized witch hat & leather spellbook', icon: '🪄' },
  ];

  const hairStyles: { id: HairStyle; label: string; color: string }[] = [
    { id: 'sakura_pink', label: 'Sakura Pink Twin-Tails', color: '#ec4899' },
    { id: 'electric_cyan', label: 'Cyan Braids', color: '#06b6d4' },
    { id: 'golden_honey', label: 'Golden Blonde Wavy', color: '#eab308' },
    { id: 'lavender_violet', label: 'Lavender Bobcut', color: '#a855f7' },
  ];

  const expressions: { id: Expression; label: string }[] = [
    { id: 'sparkle_smile', label: '✨ Sparkle Smile' },
    { id: 'shy_blush', label: '😳 Shy Blush' },
    { id: 'playful_wink', label: '😉 Playful Wink' },
    { id: 'cute_pout', label: '😤 Cute Pout' },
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
          archetype,
          hair_style: hairStyle,
          expression,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: AnimeArtResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error communicating with anime illustration engine');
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
    link.download = `anime-${archetype}-${Date.now()}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#080512] text-pink-100 flex flex-col font-sans selection:bg-pink-500/30">
      {/* Top Navbar */}
      <header className="border-b border-pink-950/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 via-rose-500 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-500/20">
            <Heart className="w-6 h-6 text-white fill-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Cute Anime Art Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-pink-300/70">Moe Anime Character & Cute Illustration Synthesizer</p>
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
          <div className="bg-slate-900/60 border border-pink-950/80 rounded-2xl p-6 backdrop-blur-sm space-y-6 shadow-xl">
            {/* Prompt Section */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-pink-200 flex justify-between items-center">
                <span>Character or Scene Description</span>
                <button 
                  onClick={handleCopyPrompt}
                  className="text-xs text-pink-400 hover:text-pink-300 flex items-center gap-1 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-pink-400" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </label>
              <textarea 
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe outfit details, pose, accessories, or cute background elements..."
                className="w-full bg-slate-950/80 border border-pink-900/50 rounded-xl p-3.5 text-sm text-pink-100 placeholder-pink-400/40 focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition resize-none"
              />
            </div>

            {/* Archetype Selector */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-pink-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-400" />
                <span>Moe Character Archetype</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {archetypes.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setArchetype(a.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      archetype === a.id 
                        ? 'bg-pink-500/15 border-pink-500/70 shadow-md shadow-pink-500/10 text-white' 
                        : 'bg-slate-950/40 border-pink-950 text-pink-300/60 hover:bg-slate-800/40 hover:text-pink-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{a.icon}</span>
                      <div>
                        <div className="text-sm font-medium">{a.label}</div>
                        <div className="text-xs text-pink-400/50">{a.desc}</div>
                      </div>
                    </div>
                    {archetype === a.id && <div className="w-2 h-2 rounded-full bg-pink-400 shadow-sm shadow-pink-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Hair Color & Style */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-pink-200 flex items-center gap-2">
                <Palette className="w-4 h-4 text-pink-400" />
                <span>Hair Style & Hue</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {hairStyles.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => setHairStyle(h.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border text-left transition ${
                      hairStyle === h.id
                        ? 'bg-slate-800 border-pink-500/70 text-white shadow-sm'
                        : 'bg-slate-950/40 border-pink-950 text-pink-300/60 hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: h.color }} />
                    <span className="truncate">{h.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Expressive Reaction */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-pink-200 flex items-center gap-2">
                <Smile className="w-4 h-4 text-pink-400" />
                <span>Facial Expression</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {expressions.map((ex) => (
                  <button
                    key={ex.id}
                    onClick={() => setExpression(ex.id)}
                    className={`py-2 rounded-lg text-xs font-medium border text-center transition ${
                      expression === ex.id
                        ? 'bg-pink-500/20 border-pink-400 text-pink-200'
                        : 'bg-slate-950/40 border-pink-950 text-pink-300/60 hover:bg-slate-800'
                    }`}
                  >
                    {ex.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-pink-500/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Drawing Moe Anime Art...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Anime Artwork
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 bg-slate-900/60 border border-pink-950/80 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-pink-950/80 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-pink-500 animate-pulse" />
                <span className="text-sm font-semibold text-pink-200">Anime Canvas</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-pink-600/20 hover:bg-pink-600/30 text-pink-300 border border-pink-500/40 text-xs font-semibold flex items-center gap-2 transition"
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

            <div className="flex-1 flex items-center justify-center min-h-[400px] bg-slate-950/60 rounded-xl border border-pink-950/60 p-6 relative overflow-hidden">
              {loading ? (
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-xl bg-pink-500/20 animate-ping" />
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center text-white">
                      <Heart className="w-8 h-8 fill-white animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-pink-300">Rendering sparkling eyes & hair ribbons...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-4 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Generated cute anime illustration"
                    className="max-h-[460px] w-auto rounded-xl shadow-2xl border border-pink-950"
                  />
                  <div className="text-center px-4 max-w-md">
                    <p className="text-xs text-pink-300/70 italic">"{result.prompt}"</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-pink-950 flex items-center justify-center mx-auto text-pink-400/40">
                    <Heart className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-pink-200">Awaiting Concept</h3>
                  <p className="text-xs text-pink-300/50">
                    Create adorable anime characters, twin-tails, and colorful moe illustrations on local hardware.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Metadata */}
            {result && (
              <div className="mt-6 pt-4 border-t border-pink-950/80 flex flex-wrap items-center justify-between text-xs text-pink-400/60 gap-4">
                <div className="flex items-center gap-4">
                  <span>Engine: <strong className="text-pink-200 font-mono">{result.engine}</strong></span>
                  <span>Render Time: <strong className="text-pink-200 font-mono">{result.inference_time_ms}ms</strong></span>
                  <span>Archetype: <strong className="text-pink-200 font-mono">{result.archetype}</strong></span>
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
