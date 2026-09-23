import React, { useState } from 'react';
import { 
  Map, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Compass, 
  Scroll, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';
import { MapStyle, MapPalette, FantasyMapResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8031';

export function App() {
  const [realmName, setRealmName] = useState<string>('The Shattered Isles of Valoria');
  const [geographicLore, setGeographicLore] = useState<string>('jagged volcanic mountain ranges, winding mist-veiled river deltas, ancient elven forest sanctuaries, and treacherous coastal shallows');
  const [style, setStyle] = useState<MapStyle>('tolkien_parchment');
  const [palette, setPalette] = useState<MapPalette>('aged_sepia');
  const [hasCompassRose, setHasCompassRose] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<FantasyMapResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const styles: { id: MapStyle; label: string; desc: string; icon: string }[] = [
    { id: 'tolkien_parchment', label: 'Tolkien Aged Ink', desc: 'Hand-drawn Middle-Earth cross-hatched peaks & parchment', icon: '📜' },
    { id: 'dnd_regional', label: 'D&D Campaign Regional', desc: 'Color topography, kingdoms, valleys & dragon lairs', icon: '🐉' },
    { id: 'nautical_chart', label: 'Antique Maritime Chart', desc: 'Rhumb lines, sea monsters, archipelagos & soundings', icon: '⛵' },
    { id: 'grimdark_war', label: 'Grimdark War Map', desc: 'Strategic battle boundaries, scorched lands & blood borders', icon: '⚔️' },
  ];

  const palettes: { id: MapPalette; label: string; desc: string }[] = [
    { id: 'aged_sepia', label: 'Aged Sepia Parchment', desc: 'Traditional burnt umber and tea-stained antique paper' },
    { id: 'dnd_color', label: 'Campaign Full Color', desc: 'Vibrant forest green, mountain granite & river blue' },
    { id: 'ocean_maritime', label: 'Deep Ocean Blue & Gold', desc: 'Maritime sapphire shallows & gold meridian lines' },
  ];

  const handleGenerate = async () => {
    if (!realmName.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          realm_name: realmName,
          geographic_lore: geographicLore,
          style,
          palette,
          has_compass_rose: hasCompassRose,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: FantasyMapResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error communicating with fantasy cartography engine');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(`${realmName}: ${geographicLore}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!result?.image_url) return;
    const link = document.createElement('a');
    link.href = result.image_url;
    link.download = `map-${realmName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#0a0806] text-amber-50 flex flex-col font-sans selection:bg-amber-500/30">
      {/* Top Navbar */}
      <header className="border-b border-amber-950/80 bg-stone-950/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-700 via-amber-600 to-yellow-500 flex items-center justify-center shadow-lg shadow-amber-900/30">
            <Map className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Fantasy Map Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-amber-200/70">Antique Cartography, D&D Campaign & Overland World Synthesizer</p>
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
          <div className="bg-stone-900/60 border border-amber-950/80 rounded-2xl p-6 backdrop-blur-sm space-y-6 shadow-xl">
            {/* Realm Name & Lore */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-amber-200 flex justify-between items-center">
                  <span>Realm / Continent Name</span>
                  <button 
                    onClick={handleCopyPrompt}
                    className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 transition"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </label>
                <input 
                  type="text"
                  value={realmName}
                  onChange={(e) => setRealmName(e.target.value)}
                  placeholder="e.g. Valoria, The Iron Reach, Eldoria..."
                  className="w-full bg-stone-950/80 border border-amber-900/50 rounded-xl p-3 text-sm text-amber-100 placeholder-amber-400/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition font-serif tracking-wider"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-amber-200">Geographic Lore & Landmarks</label>
                <textarea 
                  rows={3}
                  value={geographicLore}
                  onChange={(e) => setGeographicLore(e.target.value)}
                  placeholder="Describe mountain peaks, winding rivers, dense forests, citadel ruins..."
                  className="w-full bg-stone-950/80 border border-amber-900/50 rounded-xl p-3 text-sm text-amber-100 placeholder-amber-400/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition resize-none"
                />
              </div>
            </div>

            {/* Cartographic Style */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-amber-200 flex items-center gap-2">
                <Scroll className="w-4 h-4 text-amber-400" />
                <span>Cartography Style</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {styles.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStyle(s.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      style === s.id 
                        ? 'bg-amber-500/15 border-amber-500/70 shadow-md shadow-amber-500/10 text-white' 
                        : 'bg-stone-950/40 border-amber-950 text-amber-200/60 hover:bg-stone-800/40 hover:text-amber-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{s.icon}</span>
                      <div>
                        <div className="text-sm font-medium">{s.label}</div>
                        <div className="text-xs text-amber-400/50">{s.desc}</div>
                      </div>
                    </div>
                    {style === s.id && <div className="w-2 h-2 rounded-full bg-amber-400 shadow-sm shadow-amber-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Palette & Compass Rose */}
            <div className="space-y-3">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-amber-200">Map Palette</label>
                <div className="grid grid-cols-1 gap-2">
                  {palettes.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPalette(p.id)}
                      className={`flex items-center justify-between p-2.5 rounded-lg text-xs font-medium border text-left transition ${
                        palette === p.id
                          ? 'bg-stone-800 border-amber-500 text-white shadow-sm'
                          : 'bg-stone-950/40 border-amber-950 text-amber-200/60 hover:bg-stone-800/40'
                      }`}
                    >
                      <span className="font-semibold text-amber-200">{p.label}</span>
                      <span className="text-stone-500 text-[11px] truncate max-w-[180px]">{p.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Compass Rose Toggle */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-stone-950/50 border border-amber-950">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-amber-400" />
                  <span className="text-sm text-amber-200">Ornate Compass Rose</span>
                </div>
                <button 
                  onClick={() => setHasCompassRose(!hasCompassRose)}
                  className={`w-11 h-6 rounded-full transition-colors relative ${hasCompassRose ? 'bg-amber-600' : 'bg-stone-800'}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${hasCompassRose ? 'left-6' : 'left-1'}`} />
                </button>
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !realmName.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-700 via-amber-600 to-yellow-600 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-amber-900/30 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Drawing Mountain Ridges...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Draw Fantasy World Map
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 bg-stone-900/60 border border-amber-950/80 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-amber-950/80 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-sm font-semibold text-amber-200">Cartography Parchment</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 text-xs font-semibold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Download Map
                </button>
              )}
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm flex items-center gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex-1 flex items-center justify-center min-h-[400px] bg-stone-950/70 rounded-xl border border-amber-950/60 p-6 relative overflow-hidden">
              {loading ? (
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-xl bg-amber-500/20 animate-ping" />
                    <div className="relative w-16 h-16 rounded-xl bg-stone-800 border border-amber-700/60 flex items-center justify-center text-amber-400">
                      <Compass className="w-8 h-8 animate-spin" />
                    </div>
                  </div>
                  <p className="text-sm text-amber-300">Charting coastlines, rivers & ancient kingdoms...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-4 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Generated fantasy map"
                    className="max-h-[460px] w-auto rounded-xl shadow-2xl border border-amber-900/50"
                  />
                  <div className="text-center px-4 max-w-md">
                    <p className="text-xs text-amber-200/70 italic">"{result.realm_name}"</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-stone-900 border border-amber-950 flex items-center justify-center mx-auto text-amber-500/40">
                    <Map className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-amber-200">Awaiting Territory</h3>
                  <p className="text-xs text-amber-200/50">
                    Input kingdom lore, continents, and geography to synthesize Tolkien-style fantasy world maps locally.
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
                  <span>Style: <strong className="text-amber-200 font-mono">{result.style}</strong></span>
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
