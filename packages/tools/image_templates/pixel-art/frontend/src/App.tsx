import React, { useState } from 'react';
import { 
  Gamepad2, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Layers, 
  Grid, 
  Copy, 
  Check, 
  Palette, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';
import { BitDepth, Category, PixelScale, PixelArtResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8017';

export function App() {
  const [prompt, setPrompt] = useState<string>('cyberpunk street vendor stall with neon ramen signs and rainy puddles');
  const [bitDepth, setBitDepth] = useState<BitDepth>('16bit_snes');
  const [category, setCategory] = useState<Category>('scene');
  const [pixelScale, setPixelScale] = useState<PixelScale>(8);
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<PixelArtResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const bitDepths: { id: BitDepth; label: string; desc: string; icon: string }[] = [
    { id: '8bit_nes', label: '8-Bit NES', desc: '54 color retro console palette', icon: '🎮' },
    { id: 'gameboy_green', label: 'Game Boy', desc: '4-shade iconic green monochrome', icon: '🟢' },
    { id: '16bit_snes', label: '16-Bit SNES', desc: 'Vibrant rich 256 color sprites', icon: '✨' },
    { id: '32bit_arcade', label: '32-Bit Arcade', desc: 'High-detail Neo Geo arcade aesthetic', icon: '👾' },
    { id: 'isometric_city', label: 'Isometric 2.5D', desc: 'Habbo / SimCity isometric projection', icon: '📐' },
  ];

  const categories: { id: Category; label: string }[] = [
    { id: 'scene', label: 'Full Scene / Landscape' },
    { id: 'character_sprite', label: 'Hero Sprite' },
    { id: 'item_icon', label: 'Inventory / Item Icon' },
    { id: 'avatar', label: 'Profile Avatar' },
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
          bit_depth: bitDepth,
          category,
          pixel_scale: pixelScale,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: PixelArtResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error communicating with pixel art generator engine');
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
    link.download = `pixel-art-${bitDepth}-${Date.now()}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#060813] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30">
      {/* Top Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Gamepad2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Pixel Art Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-slate-400">Retro 8-Bit, 16-Bit SNES, Arcade & Isometric Synthesizer</p>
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
                <span>Prompt / Scene Concept</span>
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
                placeholder="Describe retro pixel scene, dungeon boss, magical potion, or cyberpunk cityscape..."
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl p-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition resize-none"
              />
            </div>

            {/* Bit Depth Style Selection */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Palette className="w-4 h-4 text-cyan-400" />
                <span>Bit-Depth & System Palette</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {bitDepths.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setBitDepth(b.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      bitDepth === b.id 
                        ? 'bg-cyan-500/10 border-cyan-500/60 shadow-md shadow-cyan-500/10 text-white' 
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
                    {bitDepth === b.id && <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-sm shadow-cyan-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Category / Asset Type */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                <span>Asset Category</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCategory(c.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border text-center transition ${
                      category === c.id
                        ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40 hover:text-slate-300'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Pixel Scaling */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <Grid className="w-4 h-4 text-slate-400" />
                  Pixel Grid Scale
                </span>
                <span className="text-xs font-mono text-cyan-400">{pixelScale}x Crisp</span>
              </label>
              <div className="grid grid-cols-4 gap-2">
                {([1, 4, 8, 16] as PixelScale[]).map((scale) => (
                  <button
                    key={scale}
                    onClick={() => setPixelScale(scale)}
                    className={`py-1.5 rounded-lg text-xs font-mono font-semibold border transition ${
                      pixelScale === scale 
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300' 
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    {scale}x
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-600 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Synthesizing Pixel Art...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Pixel Artwork
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Preview Column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-500 animate-pulse" />
                <span className="text-sm font-semibold text-slate-300">Canvas Output</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold flex items-center gap-2 transition"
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

            <div className="flex-1 flex items-center justify-center min-h-[380px] bg-slate-950/60 rounded-xl border border-slate-800/60 p-6 relative overflow-hidden">
              {loading ? (
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-xl bg-cyan-500/20 animate-ping" />
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white">
                      <Gamepad2 className="w-8 h-8 animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-slate-400">Rendering retro palette & pixel grids...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-6 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Generated pixel artwork"
                    className="max-h-[460px] w-auto rounded-lg shadow-2xl pixelated border border-slate-800"
                  />
                  
                  {/* Palette Preview */}
                  {result.palette_colors?.length > 0 && (
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-xs text-slate-400 font-mono">Synthesized Color Palette</span>
                      <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-900 border border-slate-800">
                        {result.palette_colors.map((c, i) => (
                          <div 
                            key={i} 
                            className="w-5 h-5 rounded-md border border-white/20 shadow-sm"
                            style={{ backgroundColor: c }}
                            title={c}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-center mx-auto text-slate-600">
                    <Gamepad2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Render</h3>
                  <p className="text-xs text-slate-500">
                    Choose a bit-depth preset, scale, and theme to synthesize retro pixel art directly on your hardware.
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
                  <span>Dimensions: <strong className="text-slate-300 font-mono">{result.dimensions.width}x{result.dimensions.height}</strong></span>
                </div>
                <span className="text-emerald-400">● Generation Verified</span>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
export default App;
