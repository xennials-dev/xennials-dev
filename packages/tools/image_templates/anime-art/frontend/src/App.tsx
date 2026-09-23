import React, { useState } from 'react';
import { Sparkles, Download, ShieldCheck, Film, Tv, Wand2 } from 'lucide-react';
import { AnimeArtResponse } from './types';

export default function App() {
  const [prompt, setPrompt] = useState('Cyber Shonen Hero with Glowing Eyes');
  const [era, setEra] = useState('shonen');
  const [characterType, setCharacterType] = useState('protagonist');
  const [lightingVfx, setLightingVfx] = useState('cinematic_sunbeam');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnimeArtResponse | null>(null);

  const presets = [
    { title: 'Cyber Hero', era: 'cyber_mecha', prompt: 'Cybernetic Samurai with glowing neon katana' },
    { title: '90s Retro Cel', era: 'retro_90s', prompt: '90s OVA space pilot with windblown purple hair' },
    { title: 'Cinematic Sky', era: 'shinkai_cinematic', prompt: 'Cinematic youth watching comet streak across twilight' },
    { title: 'Shonen Rival', era: 'shonen', prompt: 'Fierce battle protagonist with fire energy aura' },
    { title: 'Mecha Pilot', era: 'cyber_mecha', prompt: 'Plugsuit mecha pilot in cockpit HUD glow' },
    { title: 'Magical Girl', era: 'retro_90s', prompt: 'Star guardian transforming with radiant ribbon sparkles' },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const apiUrl = process.env.NODE_ENV === 'production' ? '/api/generate' : 'http://localhost:8036/api/generate';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          era,
          character_type: characterType,
          lighting_vfx: lightingVfx,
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
    a.download = `anime-${prompt.toLowerCase().replace(/\s+/g, '-')}.svg`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#080B14] text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30">
      {/* Header */}
      <header className="border-b border-indigo-950/40 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <Film className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Anime Art Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-mono">
                Studio Edition
              </span>
            </h1>
            <p className="text-xs text-slate-400">Cinematic illustration & character concept generator</p>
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
              Concept Presets
            </label>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setPrompt(p.prompt);
                    setEra(p.era);
                  }}
                  className="px-3 py-2 text-xs font-medium bg-slate-800/70 hover:bg-indigo-500/20 hover:border-indigo-500/30 border border-slate-700/60 rounded-xl text-slate-300 transition-all text-center truncate"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Character & Scene Description
            </label>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your anime character, costume, weapon, and emotional expression..."
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500/80 transition-all resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Aesthetic Era / Style
              </label>
              <select
                value={era}
                onChange={(e) => setEra(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="shonen">Modern Shonen High Action</option>
                <option value="retro_90s">90s Classic Cel Animation</option>
                <option value="shinkai_cinematic">Makoto Shinkai Cinematic</option>
                <option value="cyber_mecha">Cyberpunk Mecha OVA</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Character Archetype
              </label>
              <select
                value={characterType}
                onChange={(e) => setCharacterType(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="protagonist">Lead Hero Protagonist</option>
                <option value="rival">Cool Mysterious Rival</option>
                <option value="sorcerer">Arcane Mage / Sorcerer</option>
                <option value="android">Synthetic AI Android</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Lighting & Particle VFX
            </label>
            <select
              value={lightingVfx}
              onChange={(e) => setLightingVfx(e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="cinematic_sunbeam">Golden Hour Twilight Lens Flare</option>
              <option value="neon_cyber">Neon Blade Glare & Rim Lighting</option>
              <option value="cherry_blossom">Falling Sakura Petals</option>
              <option value="spark_burst">Aura Power Burst Sparks</option>
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:from-indigo-700 hover:to-pink-600 active:scale-[0.99] text-white shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Rendering Keyframe Art...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Anime Artwork</span>
              </>
            )}
          </button>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="p-4 rounded-2xl border border-slate-700/60 bg-slate-950 max-w-[460px] w-full flex items-center justify-center shadow-2xl">
                  <img
                    src={result.image_data}
                    alt={result.prompt}
                    className="max-h-[380px] w-auto drop-shadow-2xl transition-transform hover:scale-105 duration-300 rounded-xl"
                  />
                </div>
                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Era: <span className="text-indigo-400 font-medium capitalize">{result.era.replace('_', ' ')}</span> • Type: <span className="text-slate-200 capitalize font-medium">{result.character_type}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-xl border border-slate-600/80 shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5 text-indigo-400" />
                    Download Illustration
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 flex items-center justify-center mx-auto text-indigo-400">
                  <Wand2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Render</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Enter a prompt or select a preset to generate high-fidelity anime character artwork.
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
