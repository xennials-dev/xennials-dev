import React, { useState } from 'react';
import { 
  Sun, 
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
import { JoyMood, HappyPalette, HappyImageResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8026';

export function App() {
  const [prompt, setPrompt] = useState<string>('golden sunny meadow filled with blooming sunflowers, smiling friends picnicking with cheerful golden retriever');
  const [mood, setMood] = useState<JoyMood>('pure_joy');
  const [palette, setPalette] = useState<HappyPalette>('golden_sunshine');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<HappyImageResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const moods: { id: JoyMood; label: string; desc: string; icon: string }[] = [
    { id: 'pure_joy', label: 'Pure Joy & Sunshine', desc: 'Blossoming sunflowers, dandelion seeds & radiant rays', icon: '☀️' },
    { id: 'celebration', label: 'Whimsical Celebration', desc: 'Rainbow confetti, floating balloons & party joy', icon: '🎉' },
    { id: 'cozy_comfort', label: 'Cozy Contentment', desc: 'Fluffy puppy sleeping by window, warm cocoa & peace', icon: '☕' },
    { id: 'nature_serenity', label: 'Nature Wonderland', desc: 'Sparkling stream, emerald hills & peaceful rainbow', icon: '🌈' },
    { id: 'playful_friendship', label: 'Joyful Friendship', desc: 'Heartfelt laughter, playful high-fives & bright colors', icon: '🌻' },
  ];

  const palettes: { id: HappyPalette; label: string; colors: string[] }[] = [
    { id: 'golden_sunshine', label: 'Golden Honey & Sunbeam', colors: ['#f59e0b', '#fbbf24', '#fef08a'] },
    { id: 'rainbow_pastel', label: 'Rainbow Sparkle Pastel', colors: ['#ec4899', '#8b5cf6', '#06b6d4'] },
    { id: 'emerald_spring', label: 'Fresh Spring Meadow', colors: ['#10b981', '#34d399', '#6ee7b7'] },
    { id: 'coral_sunrise', label: 'Warm Coral Sunrise', colors: ['#f43f5e', '#fb7185', '#fed7aa'] },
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
          mood,
          palette,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: HappyImageResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error communicating with happy image synthesis engine');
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
    link.download = `happy-${mood}-${Date.now()}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#0d0905] text-amber-50 flex flex-col font-sans selection:bg-amber-500/30">
      {/* Top Navbar */}
      <header className="border-b border-amber-950/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-yellow-400 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Sun className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Happy Image Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-amber-200/70">Cheerful, Vibrant & Positive Visual Synthesizer</p>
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
          <div className="bg-slate-900/60 border border-amber-950/80 rounded-2xl p-6 backdrop-blur-sm space-y-6 shadow-xl">
            {/* Prompt Section */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-amber-200 flex justify-between items-center">
                <span>Joyful Scene or Concept</span>
                <button 
                  onClick={handleCopyPrompt}
                  className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </label>
              <textarea 
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe happy moments, cute animals, sunny parks, or wholesome interactions..."
                className="w-full bg-slate-950/80 border border-amber-900/50 rounded-xl p-3.5 text-sm text-amber-100 placeholder-amber-400/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition resize-none"
              />
            </div>

            {/* Mood Presets */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-amber-200 flex items-center gap-2">
                <Smile className="w-4 h-4 text-amber-400" />
                <span>Joy Mood Theme</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {moods.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMood(m.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      mood === m.id 
                        ? 'bg-amber-500/15 border-amber-500/70 shadow-md shadow-amber-500/10 text-white' 
                        : 'bg-slate-950/40 border-amber-950 text-amber-200/60 hover:bg-slate-800/40 hover:text-amber-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{m.icon}</span>
                      <div>
                        <div className="text-sm font-medium">{m.label}</div>
                        <div className="text-xs text-amber-400/50">{m.desc}</div>
                      </div>
                    </div>
                    {mood === m.id && <div className="w-2 h-2 rounded-full bg-amber-400 shadow-sm shadow-amber-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Palette Harmony */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-amber-200 flex items-center gap-2">
                <Palette className="w-4 h-4 text-amber-400" />
                <span>Color Energy</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {palettes.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPalette(p.id)}
                    className={`flex items-center gap-2 p-2.5 rounded-lg text-xs font-medium border text-left transition ${
                      palette === p.id
                        ? 'bg-slate-800 border-amber-500/70 text-white shadow-sm'
                        : 'bg-slate-950/40 border-amber-950 text-amber-200/60 hover:bg-slate-800/40'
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

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Radiating Positive Vibes...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Cheerful Visual
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 bg-slate-900/60 border border-amber-950/80 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-amber-950/80 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-sm font-semibold text-amber-200">Joyful Canvas</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 text-xs font-semibold flex items-center gap-2 transition"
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

            <div className="flex-1 flex items-center justify-center min-h-[400px] bg-slate-950/60 rounded-xl border border-amber-950/60 p-6 relative overflow-hidden">
              {loading ? (
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-xl bg-amber-500/20 animate-ping" />
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center text-white">
                      <Sun className="w-8 h-8 animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-amber-300">Infusing golden sunshine & genuine smiles...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-4 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Generated happy image"
                    className="max-h-[460px] w-auto rounded-xl shadow-2xl border border-amber-950"
                  />
                  <div className="text-center px-4 max-w-md">
                    <p className="text-xs text-amber-200/70 italic">"{result.prompt}"</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-amber-950 flex items-center justify-center mx-auto text-amber-400/40">
                    <Sun className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-amber-200">Awaiting Sunshine</h3>
                  <p className="text-xs text-amber-200/50">
                    Input a cheerful concept or select a celebration theme to synthesize vibrant, positive images locally.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Metadata */}
            {result && (
              <div className="mt-6 pt-4 border-t border-amber-950/80 flex flex-wrap items-center justify-between text-xs text-amber-400/60 gap-4">
                <div className="flex items-center gap-4">
                  <span>Engine: <strong className="text-amber-200 font-mono">{result.engine}</strong></span>
                  <span>Render Time: <strong className="text-amber-200 font-mono">{result.inference_time_ms}ms</strong></span>
                  <span>Mood: <strong className="text-amber-200 font-mono">{result.mood}</strong></span>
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
