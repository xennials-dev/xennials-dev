import React, { useState } from 'react';
import { 
  Sword, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Box, 
  Compass, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';
import { AssetType, ArtStyle, ProjectionMode, GameAssetResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8028';

export function App() {
  const [prompt, setPrompt] = useState<string>('legendary frost dragon crystal greatsword with glowing cyan runes and ornate gold pommel');
  const [assetType, setAssetType] = useState<AssetType>('mythic_weapon');
  const [artStyle, setArtStyle] = useState<ArtStyle>('stylized_handpainted');
  const [projection, setProjection] = useState<ProjectionMode>('perspective_3_4');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<GameAssetResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const assetTypes: { id: AssetType; label: string; desc: string; icon: string }[] = [
    { id: 'mythic_weapon', label: 'Mythic Weapon', desc: 'Broadswords, enchanted staves & battle axes', icon: '⚔️' },
    { id: 'alchemy_potion', label: 'Alchemy Elixir', desc: 'Swirling glowing liquid flasks & crystal bottles', icon: '🧪' },
    { id: 'treasure_chest', label: 'Treasure Chest', desc: 'Dungeon loot crates, iron bands & glowing gems', icon: '💎' },
    { id: 'scifi_crate', label: 'Sci-Fi Container', desc: 'Futuristic supply cache with biometric locks', icon: '📦' },
    { id: 'spell_icon', label: 'Ability Spell Icon', desc: 'Clean circular skill icon with elemental glow', icon: '🔥' },
  ];

  const artStyles: { id: ArtStyle; label: string }[] = [
    { id: 'stylized_handpainted', label: 'Stylized Hand-Painted' },
    { id: 'gothic_medieval', label: 'Dark Souls Gothic' },
    { id: 'low_poly', label: 'Low-Poly Faceted' },
    { id: 'scifi_hardsurface', label: 'Unreal PBR Sci-Fi' },
  ];

  const projections: { id: ProjectionMode; label: string }[] = [
    { id: 'perspective_3_4', label: '3/4 Perspective' },
    { id: 'isometric', label: 'Isometric 2.5D' },
    { id: 'front_ortho', label: 'Front Ortho' },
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
          asset_type: assetType,
          art_style: artStyle,
          projection,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: GameAssetResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error communicating with game asset forge engine');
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
    link.download = `game-asset-${assetType}-${Date.now()}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#070914] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30">
      {/* Top Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Sword className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Game Assets Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-slate-400">Game-Ready Props, Weapons, Potions & UI Icons Synthesizer</p>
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
                <span>Asset Concept & Visual Details</span>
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
                placeholder="Describe material, runes, lighting emission, or item rarity..."
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl p-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition resize-none"
              />
            </div>

            {/* Asset Type Selector */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Box className="w-4 h-4 text-cyan-400" />
                <span>Asset Category</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {assetTypes.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setAssetType(a.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      assetType === a.id 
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
                    {assetType === a.id && <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-sm shadow-cyan-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Art Style */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200">Art Style</label>
              <div className="grid grid-cols-2 gap-2">
                {artStyles.map((as) => (
                  <button
                    key={as.id}
                    onClick={() => setArtStyle(as.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border text-center transition ${
                      artStyle === as.id
                        ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40'
                    }`}
                  >
                    {as.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Camera / Projection */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Compass className="w-4 h-4 text-indigo-400" />
                <span>Camera Projection</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {projections.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setProjection(p.id)}
                    className={`py-2 rounded-lg text-xs font-medium border text-center transition ${
                      projection === p.id
                        ? 'bg-indigo-500/20 border-indigo-400 text-indigo-300'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Forging Game Asset...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Game Asset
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
                <span className="text-sm font-semibold text-slate-300">Sprite Viewport</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Download Asset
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
                      <Sword className="w-8 h-8 animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-slate-400">Isolating transparency & baking emission maps...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-4 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Generated game asset"
                    className="max-h-[460px] w-auto rounded-xl shadow-2xl border border-slate-800"
                  />
                  <div className="text-center px-4 max-w-md">
                    <p className="text-xs text-slate-400 italic">"{result.prompt}"</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-center mx-auto text-slate-600">
                    <Sword className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Forge</h3>
                  <p className="text-xs text-slate-500">
                    Design mythic weapons, potions, or sci-fi crates isolated on transparent backgrounds for your game engine.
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
                  <span>Type: <strong className="text-slate-300 font-mono">{result.asset_type}</strong></span>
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
