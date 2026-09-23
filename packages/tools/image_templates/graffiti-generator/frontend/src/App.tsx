import React, { useState } from 'react';
import { 
  SprayCan, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Droplet, 
  Palette, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';
import { GraffitiStyle, WallSurface, Colorway, GraffitiResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8027';

export function App() {
  const [tagText, setTagText] = useState<string>('XENNIALS');
  const [style, setStyle] = useState<GraffitiStyle>('wildstyle');
  const [wallSurface, setWallSurface] = useState<WallSurface>('red_brick');
  const [colorway, setColorway] = useState<Colorway>('miami_vice');
  const [hasDrips, setHasDrips] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<GraffitiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const styles: { id: GraffitiStyle; label: string; desc: string; icon: string }[] = [
    { id: 'wildstyle', label: 'Wildstyle Complex', desc: 'Interlocking 3D bevels, sharp arrows & keylines', icon: '⚡' },
    { id: 'bubble_throwup', label: 'Bubble Throw-Up', desc: 'Fast puffy balloon letters with thick spray outline', icon: '🎈' },
    { id: 'stencil_art', label: 'Urban Stencil Art', desc: 'Banksy style multi-layer crisp spray silhouettes', icon: '🎨' },
    { id: 'calligraffiti', label: 'Chicano Calligraffiti', desc: 'Chisel tip Gothic handstyle sweeps & flourishes', icon: '✒️' },
    { id: 'block_burner', label: '3D Block Burner', desc: 'Massive vanishing point drop shadows & chrome shine', icon: '🧱' },
  ];

  const walls: { id: WallSurface; label: string }[] = [
    { id: 'red_brick', label: 'NYC Red Brick' },
    { id: 'subway_car', label: 'Subway Steel Car' },
    { id: 'cracked_concrete', label: 'Alley Concrete' },
    { id: 'corrugated_metal', label: 'Corrugated Sheet' },
  ];

  const colorways: { id: Colorway; label: string; colors: string[] }[] = [
    { id: 'miami_vice', label: 'Miami Vice Hot Pink & Cyan', colors: ['#ec4899', '#06b6d4', '#fef08a'] },
    { id: 'toxic_sludge', label: 'Toxic Acid Lime & Violet', colors: ['#84cc16', '#a855f7', '#22c55e'] },
    { id: 'fire_burner', label: 'Fire Burner Crimson & Amber', colors: ['#ef4444', '#f59e0b', '#fbbf24'] },
    { id: 'electric_ice', label: 'Electric Blue & Ice White', colors: ['#38bdf8', '#6366f1', '#ffffff'] },
  ];

  const handleGenerate = async () => {
    if (!tagText.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tag_text: tagText,
          style,
          wall_surface: wallSurface,
          colorway,
          has_drips: hasDrips,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: GraffitiResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error communicating with street art generator engine');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyTag = () => {
    navigator.clipboard.writeText(tagText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!result?.image_url) return;
    const link = document.createElement('a');
    link.href = result.image_url;
    link.download = `graffiti-${tagText.toLowerCase()}-${Date.now()}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 flex flex-col font-sans selection:bg-rose-500/30">
      {/* Top Navbar */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-600 via-rose-500 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-500/20">
            <SprayCan className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Street-Style Graffiti Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-zinc-400">Urban Wildstyle, Bubble Throw-Up & Aerosol Mural Synthesizer</p>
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
            {/* Tag Word */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-200 flex justify-between items-center">
                <span>Tag / Crew Word / Handle</span>
                <button 
                  onClick={handleCopyTag}
                  className="text-xs text-zinc-400 hover:text-rose-400 flex items-center gap-1 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-zinc-400" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </label>
              <input 
                type="text"
                value={tagText}
                onChange={(e) => setTagText(e.target.value.toUpperCase())}
                placeholder="Enter tag (e.g. XENNIALS, TOKENS, REBEL)..."
                className="w-full bg-zinc-950/80 border border-zinc-700 rounded-xl p-3 text-sm text-zinc-100 placeholder-zinc-500 font-mono font-bold tracking-wider focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition uppercase"
              />
            </div>

            {/* Graffiti Style */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                <SprayCan className="w-4 h-4 text-rose-400" />
                <span>Lettering Style</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {styles.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStyle(s.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      style === s.id 
                        ? 'bg-rose-500/15 border-rose-500/70 shadow-md shadow-rose-500/10 text-white' 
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
                    {style === s.id && <div className="w-2 h-2 rounded-full bg-rose-400 shadow-sm shadow-rose-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Wall Surface */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-200">Urban Wall Surface</label>
              <div className="grid grid-cols-2 gap-2">
                {walls.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => setWallSurface(w.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border text-center transition ${
                      wallSurface === w.id
                        ? 'bg-zinc-800 border-zinc-500 text-zinc-100 shadow-sm'
                        : 'bg-zinc-950/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800/40'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Colorway & Paint Drips */}
            <div className="space-y-3">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                  <Palette className="w-4 h-4 text-amber-400" />
                  <span>Aerosol Color Palette</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {colorways.map((cw) => (
                    <button
                      key={cw.id}
                      onClick={() => setColorway(cw.id)}
                      className={`flex items-center gap-2 p-2.5 rounded-lg text-xs font-medium border text-left transition ${
                        colorway === cw.id
                          ? 'bg-zinc-800 border-rose-500 text-white shadow-sm'
                          : 'bg-zinc-950/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800/40'
                      }`}
                    >
                      <div className="flex items-center -space-x-1">
                        {cw.colors.map((c, i) => (
                          <div key={i} className="w-3.5 h-3.5 rounded-full border border-zinc-900 shadow-sm" style={{ backgroundColor: c }} />
                        ))}
                      </div>
                      <span className="truncate">{cw.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Drips Toggle */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-950/50 border border-zinc-800">
                <div className="flex items-center gap-2">
                  <Droplet className="w-4 h-4 text-rose-400" />
                  <span className="text-sm text-zinc-200">Aerosol Paint Drips</span>
                </div>
                <button 
                  onClick={() => setHasDrips(!hasDrips)}
                  className={`w-11 h-6 rounded-full transition-colors relative ${hasDrips ? 'bg-rose-500' : 'bg-zinc-800'}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${hasDrips ? 'left-6' : 'left-1'}`} />
                </button>
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !tagText.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-rose-500 via-pink-600 to-amber-500 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-rose-500/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Spraying Aerosol Tag...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Spray Graffiti Mural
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
                <div className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
                <span className="text-sm font-semibold text-zinc-300">Street Wall Canvas</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 text-xs font-semibold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Download Mural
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
                    <div className="absolute inset-0 rounded-xl bg-rose-500/20 animate-ping" />
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center text-white">
                      <SprayCan className="w-8 h-8 animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-zinc-400">Layering fat caps, keylines & dripping aerosol pigment...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-4 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Generated graffiti tag"
                    className="max-h-[460px] w-auto rounded-xl shadow-2xl border border-zinc-800"
                  />
                  <div className="text-center px-4 max-w-md">
                    <p className="text-xs text-zinc-400 font-mono tracking-wider">"{result.tag_text}" on {result.wall_surface.replace('_', ' ')}</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-600">
                    <SprayCan className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-300">Ready to Spray</h3>
                  <p className="text-xs text-zinc-500">
                    Type any word or crew tag to synthesize authentic wildstyle or throw-up murals on brick, concrete, or steel.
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
                  <span>Style: <strong className="text-zinc-300 font-mono">{result.style}</strong></span>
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
