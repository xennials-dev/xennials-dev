import React, { useState } from 'react';
import { 
  Gem, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  FileCode, 
  Tag, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';
import { Archetype, NFTArtResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8020';

export function App() {
  const [concept, setConcept] = useState<string>('cyberpunk ronin with glowing plasma katana and holographic oni mask');
  const [archetype, setArchetype] = useState<Archetype>('cyber_samurai');
  const [collectionName, setCollectionName] = useState<string>('Genesis Xennials Club');
  const [forcedRarity, setForcedRarity] = useState<string>('auto');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<NFTArtResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const archetypes: { id: Archetype; label: string; desc: string; icon: string }[] = [
    { id: 'cyber_samurai', label: 'Cyber Samurai', desc: 'Neon blade & tactical cybernetic armor', icon: '⚔️' },
    { id: 'bored_ape', label: 'Primate Club', desc: 'Nonchalant streetwear anthropomorphic avatar', icon: '🐵' },
    { id: 'pixel_punks', label: 'Crypto Punk Vibe', desc: '24x24 generative nostalgia pixel aesthetic', icon: '👾' },
    { id: 'cosmic_astronaut', label: 'Cosmic Voyager', desc: 'Reflective gold visor with nebula backdrop', icon: '🚀' },
    { id: 'mecha_diorama', label: '3D Vinyl Collectible', desc: 'Glossy toy packaging & pedestal presentation', icon: '🤖' },
  ];

  const rarities = ['auto', 'Common', 'Rare', 'Epic', 'Legendary', 'Mythic'];

  const handleGenerate = async () => {
    if (!concept.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          concept,
          archetype,
          collection_name: collectionName,
          forced_rarity: forcedRarity,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: NFTArtResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local NFT generative engine');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadImage = () => {
    if (!result?.image_url) return;
    const link = document.createElement('a');
    link.href = result.image_url;
    link.download = `nft-${result.token_id}.svg`;
    link.click();
  };

  const handleDownloadMetadata = () => {
    if (!result?.metadata) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(result.metadata, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `metadata-${result.token_id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(concept);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#070914] text-slate-100 flex flex-col font-sans selection:bg-pink-500/30">
      {/* Top Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-pink-500/20">
            <Gem className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              NFT Art Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-slate-400">Generative Avatar Synthesizer with ERC-721 Metadata Export</p>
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
            {/* Concept / Prompt */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex justify-between items-center">
                <span>Avatar Concept / Trait Prompt</span>
                <button 
                  onClick={handleCopyPrompt}
                  className="text-xs text-slate-400 hover:text-pink-400 flex items-center gap-1 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </label>
              <textarea 
                rows={3}
                value={concept}
                onChange={(e) => setConcept(e.target.value)}
                placeholder="Describe character expression, cyber implants, apparel, or weapon accessories..."
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl p-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition resize-none"
              />
            </div>

            {/* Archetype Selector */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Tag className="w-4 h-4 text-pink-400" />
                <span>Collectible Archetype</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {archetypes.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setArchetype(a.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      archetype === a.id 
                        ? 'bg-pink-500/10 border-pink-500/60 shadow-md shadow-pink-500/10 text-white' 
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
                    {archetype === a.id && <div className="w-2 h-2 rounded-full bg-pink-400 shadow-sm shadow-pink-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Collection Name & Rarity Force */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Collection Name</label>
                <input 
                  type="text"
                  value={collectionName}
                  onChange={(e) => setCollectionName(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-200 focus:ring-2 focus:ring-pink-500/40 outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Rarity Tier</label>
                <select 
                  value={forcedRarity}
                  onChange={(e) => setForcedRarity(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-200 focus:ring-2 focus:ring-pink-500/40 outline-none"
                >
                  {rarities.map((r) => (
                    <option key={r} value={r}>{r === 'auto' ? '🎲 Random Roll' : r}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !concept.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-pink-500/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Rolling Random Traits...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Synthesize Generative NFT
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
                <div className="w-3 h-3 rounded-full bg-pink-500 animate-pulse" />
                <span className="text-sm font-semibold text-slate-300">NFT Token Display</span>
              </div>
              {result && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDownloadMetadata}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition"
                  >
                    <FileCode className="w-3.5 h-3.5" />
                    ERC-721 JSON
                  </button>
                  <button
                    onClick={handleDownloadImage}
                    className="px-3 py-1.5 rounded-lg bg-pink-600/20 hover:bg-pink-600/30 text-pink-300 border border-pink-500/40 text-xs font-semibold flex items-center gap-1.5 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Image
                  </button>
                </div>
              )}
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm flex items-center gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex-1 flex flex-col items-center justify-center min-h-[400px] bg-slate-950/60 rounded-xl border border-slate-800/60 p-6 relative overflow-hidden">
              {loading ? (
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-xl bg-pink-500/20 animate-ping" />
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-pink-600 to-indigo-600 flex items-center justify-center text-white">
                      <Gem className="w-8 h-8 animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-slate-400">Minting traits & compiling token metadata...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-5 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="NFT collectible"
                    className="max-h-[380px] w-auto rounded-xl shadow-2xl border border-slate-800"
                  />
                  {/* Trait Matrix Pills */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 w-full max-w-md">
                    {result.traits.map((t, idx) => (
                      <div key={idx} className="bg-slate-900/80 border border-slate-800 rounded-lg p-2 text-center">
                        <div className="text-[10px] text-slate-500 uppercase tracking-wider">{t.trait_type}</div>
                        <div className="text-xs font-semibold text-slate-200 truncate">{t.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-center mx-auto text-slate-600">
                    <Gem className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Mint</h3>
                  <p className="text-xs text-slate-500">
                    Generate unique rarity-scored avatars with OpenSea-compatible ERC-721 metadata on local hardware.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Metadata */}
            {result && (
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-4">
                <div className="flex items-center gap-4">
                  <span>Token: <strong className="text-slate-300 font-mono">#{result.token_id}</strong></span>
                  <span>Rarity: <strong style={{ color: result.rarity_color }} className="font-bold">{result.rarity_tier}</strong></span>
                  <span>Inference: <strong className="text-slate-300 font-mono">{result.inference_time_ms}ms</strong></span>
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
