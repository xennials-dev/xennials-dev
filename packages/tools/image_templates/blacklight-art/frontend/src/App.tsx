import React, { useState } from 'react';
import { Sparkles, Download, ShieldCheck, Zap, SunMedium } from 'lucide-react';
import { BlacklightArtResponse } from './types';

export default function App() {
  const [subject, setSubject] = useState('Bioluminescent Jellyfish Mandala');
  const [theme, setTheme] = useState('psychedelic');
  const [uvIntensity, setUvIntensity] = useState(85);
  const [neonPalette, setNeonPalette] = useState('electric_rave');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BlacklightArtResponse | null>(null);

  const presets = [
    { title: 'Neon Jellyfish', palette: 'bioluminescent', subject: 'Bioluminescent Jellyfish Mandala' },
    { title: 'Electric Tiger', palette: 'electric_rave', subject: 'Fluorescent Neon Bengal Tiger' },
    { title: 'Cosmic Shaman', palette: 'cyber_uv', subject: 'Psychedelic UV Astral Shaman' },
    { title: 'Solar Phoenix', palette: 'solar_flare', subject: 'Glowing Solar Neon Phoenix' },
    { title: 'Alien Flora', palette: 'bioluminescent', subject: 'Bioluminescent Alien Rainforest Flora' },
    { title: 'Cyber Mandala', palette: 'cyber_uv', subject: 'Sacred Geometric UV Rave Mandala' },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const apiUrl = process.env.NODE_ENV === 'production' ? '/api/generate' : 'http://localhost:8035/api/generate';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          theme,
          uv_intensity: uvIntensity,
          neon_palette: neonPalette,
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
    a.download = `blacklight-${subject.toLowerCase().replace(/\s+/g, '-')}.svg`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#030107] text-slate-100 flex flex-col font-sans selection:bg-fuchsia-500/30">
      {/* Header */}
      <header className="border-b border-fuchsia-950/40 bg-black/60 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-fuchsia-600 via-purple-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-fuchsia-600/30">
            <Zap className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Blacklight Art Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30 font-mono">
                UV Fluorescent
              </span>
            </h1>
            <p className="text-xs text-slate-400">Glowing neon & bioluminescent psychedelic visual synthesis</p>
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
        <div className="lg:col-span-5 space-y-6 bg-slate-950/80 border border-fuchsia-900/30 p-6 rounded-2xl backdrop-blur-xl shadow-2xl shadow-fuchsia-950/20">
          <div>
            <label className="text-xs font-semibold text-fuchsia-300 uppercase tracking-wider block mb-2">
              Curated UV Presets
            </label>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setSubject(p.subject);
                    setNeonPalette(p.palette);
                  }}
                  className="px-3 py-2 text-xs font-medium bg-slate-900/80 hover:bg-fuchsia-950/60 hover:border-fuchsia-500/50 border border-slate-800/80 rounded-xl text-slate-300 transition-all text-center truncate"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Artwork Subject & Prompt
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Fluorescent Neon Jungle, Cyber Skull..."
              className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-fuchsia-500/80 focus:ring-1 focus:ring-fuchsia-500/80 transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Style Mood
              </label>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-fuchsia-500"
              >
                <option value="psychedelic">Psychedelic 70s</option>
                <option value="cyber_rave">90s Cyber Rave</option>
                <option value="bioluminescent">Deep Bioluminescence</option>
                <option value="astral">Astral Visionary</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Neon Palette
              </label>
              <select
                value={neonPalette}
                onChange={(e) => setNeonPalette(e.target.value)}
                className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-fuchsia-500"
              >
                <option value="electric_rave">Electric Rave (Green/Pink)</option>
                <option value="cyber_uv">Cyber UV (Magenta/Cyan)</option>
                <option value="bioluminescent">Bioluminescent (Aqua/Lime)</option>
                <option value="solar_flare">Solar Flare (Red/Yellow)</option>
              </select>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <SunMedium className="w-3.5 h-3.5 text-fuchsia-400" />
                UV Phosphor Intensity: {uvIntensity}%
              </label>
            </div>
            <input
              type="range"
              min="30"
              max="100"
              value={uvIntensity}
              onChange={(e) => setUvIntensity(Number(e.target.value))}
              className="w-full accent-fuchsia-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500 hover:from-fuchsia-500 hover:to-cyan-400 active:scale-[0.99] text-white shadow-lg shadow-fuchsia-600/30 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Energizing UV Phosphors...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Blacklight Artwork</span>
              </>
            )}
          </button>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-black/90 border border-fuchsia-950/60 rounded-2xl p-6 backdrop-blur-xl shadow-2xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="p-4 rounded-2xl border border-fuchsia-900/40 bg-black max-w-[460px] w-full flex items-center justify-center shadow-[0_0_50px_rgba(217,70,239,0.15)]">
                  <img
                    src={result.image_data}
                    alt={result.subject}
                    className="max-h-[380px] w-auto drop-shadow-[0_0_25px_rgba(217,70,239,0.3)] transition-transform hover:scale-105 duration-300 rounded-xl"
                  />
                </div>
                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-900 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Intensity: <span className="text-fuchsia-400 font-mono font-medium">{result.uv_intensity}%</span> • Theme: <span className="text-slate-200 capitalize font-medium">{result.theme}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-fuchsia-300 rounded-xl border border-fuchsia-800/60 shadow-lg shadow-fuchsia-950/50 transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download UV Art
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-fuchsia-950/20 border border-fuchsia-900/30 flex items-center justify-center mx-auto text-fuchsia-400">
                  <Zap className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Awaiting UV Lamp Ignition</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Select a theme or preset to synthesize high-contrast fluorescent blacklight posters.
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
