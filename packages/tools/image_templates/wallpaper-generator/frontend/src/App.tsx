import React, { useState } from 'react';
import { Sparkles, Download, ShieldCheck, Monitor, Smartphone, Maximize2, Moon } from 'lucide-react';
import { WallpaperResponse } from './types';

export default function App() {
  const [theme, setTheme] = useState('Abstract Fluid Aurora');
  const [aspectRatio, setAspectRatio] = useState('desktop_16_9');
  const [colorScheme, setColorScheme] = useState('aurora');
  const [oledBlack, setOledBlack] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<WallpaperResponse | null>(null);

  const presets = [
    { title: 'Fluid Aurora', ratio: 'desktop_16_9', scheme: 'aurora', theme: 'Abstract Fluid Aurora Borealis' },
    { title: 'Cyber Horizon', ratio: 'desktop_16_9', scheme: 'cyber_neon', theme: 'Neon Cyber Horizon Waves' },
    { title: 'Mobile OLED Void', ratio: 'mobile_9_16', scheme: 'sunset_fire', theme: 'Solar Flare Minimalist Curve' },
    { title: 'Ultrawide Emerald', ratio: 'ultrawide_21_9', scheme: 'deep_emerald', theme: 'Deep Ocean Trench Flow' },
    { title: 'Mono Topo', ratio: 'desktop_16_9', scheme: 'monochrome_minimal', theme: 'Monochrome Topographical Wave' },
    { title: 'Mobile Aurora', ratio: 'mobile_9_16', scheme: 'aurora', theme: 'Vertical Cosmic Aurora Ribbon' },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const apiUrl = process.env.NODE_ENV === 'production' ? '/api/generate' : 'http://localhost:8039/api/generate';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          theme,
          aspect_ratio: aspectRatio,
          color_scheme: colorScheme,
          oled_black: oledBlack,
        }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!result?.image_data) return;
    const a = document.createElement('a');
    a.href = result.image_data;
    a.download = `wallpaper-${aspectRatio}-${colorScheme}.svg`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#030407] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-black/60 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Monitor className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Wallpaper Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                OLED 4K UHD
              </span>
            </h1>
            <p className="text-xs text-slate-400">Precision wallpapers for Desktop, Mobile & Ultrawide displays</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Air-Gapped & Offline</span>
        </div>
      </header>

      {/* Main Studio */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl backdrop-blur-xl shadow-xl">
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Featured Concepts
            </label>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setTheme(p.theme);
                    setAspectRatio(p.ratio);
                    setColorScheme(p.scheme);
                  }}
                  className="px-3 py-2 text-xs font-medium bg-slate-800/70 hover:bg-cyan-500/20 hover:border-cyan-500/30 border border-slate-700/60 rounded-xl text-slate-300 transition-all text-center truncate"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Display Form Factor
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setAspectRatio('desktop_16_9')}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-medium transition-all ${
                  aspectRatio === 'desktop_16_9'
                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-md'
                    : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <Monitor className="w-4 h-4" />
                <span>Desktop (16:9)</span>
              </button>

              <button
                type="button"
                onClick={() => setAspectRatio('mobile_9_16')}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-medium transition-all ${
                  aspectRatio === 'mobile_9_16'
                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-md'
                    : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>Mobile (9:16)</span>
              </button>

              <button
                type="button"
                onClick={() => setAspectRatio('ultrawide_21_9')}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-medium transition-all ${
                  aspectRatio === 'ultrawide_21_9'
                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-md'
                    : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <Maximize2 className="w-4 h-4" />
                <span>Ultrawide (21:9)</span>
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Wallpaper Motif & Prompt
            </label>
            <input
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="e.g. Abstract Fluid Waves, Minimalist Dunes..."
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/80 transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Color Symphony
              </label>
              <select
                value={colorScheme}
                onChange={(e) => setColorScheme(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="aurora">Aurora Borealis (Teal/Violet)</option>
                <option value="sunset_fire">Sunset Fire (Crimson/Gold)</option>
                <option value="cyber_neon">Cyber Neon (Magenta/Cyan)</option>
                <option value="deep_emerald">Deep Ocean Emerald</option>
                <option value="monochrome_minimal">Monochrome Graphite</option>
              </select>
            </div>

            <div className="flex flex-col justify-end">
              <label className="flex items-center gap-2 cursor-pointer bg-slate-950/80 border border-slate-700/80 px-3 py-2.5 rounded-xl hover:border-slate-600 transition-all">
                <input
                  type="checkbox"
                  checked={oledBlack}
                  onChange={(e) => setOledBlack(e.target.checked)}
                  className="rounded border-slate-700 text-cyan-500 focus:ring-cyan-500"
                />
                <span className="text-xs text-slate-300 font-medium">True OLED #000000</span>
              </label>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 hover:from-cyan-600 hover:to-fuchsia-600 active:scale-[0.99] text-white shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Synthesizing OLED Wallpaper...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate High-Res Wallpaper</span>
              </>
            )}
          </button>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-black/90 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-2xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="p-2 rounded-2xl border border-slate-800 bg-black max-w-[540px] w-full flex items-center justify-center shadow-2xl overflow-hidden">
                  <img
                    src={result.image_data}
                    alt={result.theme}
                    className="max-h-[420px] w-auto drop-shadow-2xl transition-transform hover:scale-[1.02] duration-300 rounded-xl"
                  />
                </div>
                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-900 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Resolution: <span className="text-cyan-400 font-mono font-medium">{result.width}×{result.height}</span> • Ratio: <span className="text-slate-200 uppercase font-medium">{result.aspect_ratio.replace(/_/g, ' ')}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-white rounded-xl border border-cyan-500/40 shadow-lg shadow-cyan-950/40 transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5 text-cyan-400" />
                    Download Wallpaper SVG
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-cyan-950/20 border border-cyan-900/30 flex items-center justify-center mx-auto text-cyan-400">
                  <Moon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Render Wallpaper</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Select your device aspect ratio and color symphony to generate high-resolution OLED backdrops.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
