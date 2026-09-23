import React, { useState } from 'react';
import { 
  Shapes, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Type, 
  Palette, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';
import { LogoStyle, BrandPalette, LogoResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8024';

export function App() {
  const [brandName, setBrandName] = useState<string>('Nexus Quantum');
  const [industryConcept, setIndustryConcept] = useState<string>('distributed cloud computing, cryptographic security, and neural networks');
  const [style, setStyle] = useState<LogoStyle>('minimal_geometric');
  const [palette, setPalette] = useState<BrandPalette>('silicon_cyan');
  const [hasTagline, setHasTagline] = useState<boolean>(true);
  const [tagline, setTagline] = useState<string>('INTELLIGENCE UNBOUND');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<LogoResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const styles: { id: LogoStyle; label: string; desc: string; icon: string }[] = [
    { id: 'minimal_geometric', label: 'Minimalist Geometric', desc: 'Sharp iconic lines, Swiss design, Paul Rand style', icon: '📐' },
    { id: 'tech_network', label: 'Tech Startup Network', desc: 'Interconnected nodes, circuits, modern SaaS glow', icon: '⚡' },
    { id: 'luxury_monogram', label: 'Luxury Monogram', desc: 'Interlocking serif gold letters on obsidian', icon: '👑' },
    { id: 'dynamic_mascot', label: 'Gaming Mascot Crest', desc: 'Bold aggressive contours & dynamic athletic energy', icon: '🛡️' },
    { id: 'golden_ratio', label: 'Golden Ratio Sacred', desc: 'Fibonacci spiral curves & balanced geometry', icon: '🌀' },
  ];

  const palettes: { id: BrandPalette; label: string; primary: string; secondary: string }[] = [
    { id: 'silicon_cyan', label: 'Silicon Cyan & Azure', primary: '#0284c7', secondary: '#38bdf8' },
    { id: 'cyber_neon', label: 'Cyber Violet & Pink', primary: '#a855f7', secondary: '#ec4899' },
    { id: 'luxury_gold', label: 'Obsidian & Gold Leaf', primary: '#d97706', secondary: '#fef08a' },
    { id: 'eco_emerald', label: 'Bio Emerald & Mint', primary: '#16a34a', secondary: '#4ade80' },
  ];

  const handleGenerate = async () => {
    if (!brandName.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brand_name: brandName,
          industry_concept: industryConcept,
          style,
          palette,
          has_tagline: hasTagline,
          tagline,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: LogoResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error communicating with brand logo engine');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyConcept = () => {
    navigator.clipboard.writeText(`${brandName} - ${industryConcept}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!result?.image_url) return;
    const link = document.createElement('a');
    link.href = result.image_url;
    link.download = `logo-${brandName.toLowerCase().replace(/\s+/g, '-')}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#070914] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30">
      {/* Top Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Shapes className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Brand Logo Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-slate-400">Vector Corporate, Startup & Luxury Identity Synthesizer</p>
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
            {/* Brand Name & Tagline */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-200 flex justify-between items-center">
                  <span>Brand / Company Name</span>
                  <button 
                    onClick={handleCopyConcept}
                    className="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1 transition"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </label>
                <input 
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="e.g. Nexus Quantum, StellarPay, Aether..."
                  className="w-full bg-slate-950/80 border border-slate-700 rounded-xl p-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-200">Industry Sector & Core Motif</label>
                <textarea 
                  rows={2}
                  value={industryConcept}
                  onChange={(e) => setIndustryConcept(e.target.value)}
                  placeholder="Describe your market, audience, or visual icons..."
                  className="w-full bg-slate-950/80 border border-slate-700 rounded-xl p-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-300">Brand Tagline</label>
                  <label className="text-xs text-slate-400 flex items-center gap-1.5 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={hasTagline} 
                      onChange={(e) => setHasTagline(e.target.checked)}
                      className="rounded bg-slate-900 border-slate-700 text-cyan-500 focus:ring-0"
                    />
                    Include Tagline
                  </label>
                </div>
                {hasTagline && (
                  <input 
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    className="w-full bg-slate-950/80 border border-slate-700 rounded-lg p-2 text-xs text-slate-200 focus:ring-2 focus:ring-cyan-500/40 outline-none"
                  />
                )}
              </div>
            </div>

            {/* Logo Style Presets */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Shapes className="w-4 h-4 text-cyan-400" />
                <span>Logo Aesthetic Style</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {styles.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStyle(s.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      style === s.id 
                        ? 'bg-cyan-500/10 border-cyan-500/60 shadow-md shadow-cyan-500/10 text-white' 
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{s.icon}</span>
                      <div>
                        <div className="text-sm font-medium">{s.label}</div>
                        <div className="text-xs text-slate-500">{s.desc}</div>
                      </div>
                    </div>
                    {style === s.id && <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-sm shadow-cyan-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand Color Harmony */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Palette className="w-4 h-4 text-indigo-400" />
                <span>Brand Color Harmony</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {palettes.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPalette(p.id)}
                    className={`flex items-center gap-2.5 p-2.5 rounded-lg text-xs font-medium border text-left transition ${
                      palette === p.id
                        ? 'bg-slate-800 border-slate-600 text-white shadow-sm'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center -space-x-1">
                      <div className="w-3.5 h-3.5 rounded-full border border-slate-900 shadow-sm" style={{ backgroundColor: p.primary }} />
                      <div className="w-3.5 h-3.5 rounded-full border border-slate-900 shadow-sm" style={{ backgroundColor: p.secondary }} />
                    </div>
                    <span className="truncate">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !brandName.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Generating Brand Identity...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Synthesize Vector Logo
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
                <span className="text-sm font-semibold text-slate-300">Identity Canvas</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Download Vector SVG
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
                      <Shapes className="w-8 h-8 animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-slate-400">Rendering geometry, kerning typography & harmonic vectors...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-4 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Generated brand logo"
                    className="max-h-[460px] w-auto rounded-xl shadow-2xl border border-slate-800"
                  />
                  {/* Palette Swatches */}
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-[11px] text-slate-400 mr-2">Brand Palette:</span>
                    {result.colors.map((c, i) => (
                      <div 
                        key={i} 
                        className="w-5 h-5 rounded-md border border-white/20 shadow-sm" 
                        style={{ backgroundColor: c }}
                        title={c}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-center mx-auto text-slate-600">
                    <Shapes className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Brand</h3>
                  <p className="text-xs text-slate-500">
                    Enter your brand name and design aesthetic to synthesize clean vector logos on local hardware.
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
                  <span>Style: <strong className="text-slate-300 font-mono">{result.style}</strong></span>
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
