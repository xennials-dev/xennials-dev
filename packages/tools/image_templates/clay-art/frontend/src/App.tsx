import React, { useState } from 'react';
import { Sparkles, Download, ShieldCheck, Smile, Disc, Sliders } from 'lucide-react';
import { ClayArtResponse } from './types';

export default function App() {
  const [character, setCharacter] = useState('Playful Bear Cub');
  const [clayType, setClayType] = useState('plasticine');
  const [glossLevel, setGlossLevel] = useState('satin');
  const [primaryColor, setPrimaryColor] = useState('terracotta');
  const [mood, setMood] = useState('cheerful');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ClayArtResponse | null>(null);

  const presets = [
    { title: 'Playful Bear', color: 'terracotta', character: 'Playful Bear Cub' },
    { title: 'Chibi Dragon', color: 'mint_green', character: 'Cute Clay Dragon' },
    { title: 'Clay Astronaut', color: 'playdough_blue', character: 'Stop-Motion Astronaut' },
    { title: 'Chubby Penguin', color: 'terracotta', character: 'Chubby Round Penguin' },
    { title: 'Magic Mushroom', color: 'pastel_pink', character: 'Smiling Clay Mushroom' },
    { title: 'Happy Robot', color: 'sunny_yellow', character: 'Tiny Plasticine Bot' },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const apiUrl = process.env.NODE_ENV === 'production' ? '/api/generate' : 'http://localhost:8034/api/generate';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          character,
          clay_type: clayType,
          gloss_level: glossLevel,
          primary_color: primaryColor,
          mood,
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
    a.download = `clay-${character.toLowerCase().replace(/\s+/g, '-')}.svg`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#0A0D14] text-slate-100 flex flex-col font-sans selection:bg-amber-500/30">
      {/* Top Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 to-rose-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Disc className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Clay Art Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">
                Stop-Motion 3D
              </span>
            </h1>
            <p className="text-xs text-slate-400">Tactile plasticine & claymation character sculpting studio</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Air-Gapped & Offline</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form Controls */}
        <div className="lg:col-span-5 space-y-6 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl backdrop-blur-xl shadow-xl">
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Sculpt Presets
            </label>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setCharacter(p.character);
                    setPrimaryColor(p.color);
                  }}
                  className="px-3 py-2 text-xs font-medium bg-slate-800/70 hover:bg-amber-500/20 hover:border-amber-500/30 border border-slate-700/60 rounded-xl text-slate-300 transition-all text-center truncate"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Character or Subject
            </label>
            <input
              type="text"
              value={character}
              onChange={(e) => setCharacter(e.target.value)}
              placeholder="e.g. Playful Bear, Chubby Monster..."
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/80 transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Clay Texture
              </label>
              <select
                value={clayType}
                onChange={(e) => setClayType(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="plasticine">Plasticine Modeling</option>
                <option value="polymer">Polymer Baked Clay</option>
                <option value="terracotta">Rustic Terracotta</option>
                <option value="dough">Soft Playdough</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Surface Finish
              </label>
              <select
                value={glossLevel}
                onChange={(e) => setGlossLevel(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="satin">Smooth Satin</option>
                <option value="shiny">Glossy Glazed</option>
                <option value="matte">Chalky Matte</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Clay Color
              </label>
              <select
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="terracotta">Warm Terracotta</option>
                <option value="playdough_blue">Playdough Blue</option>
                <option value="pastel_pink">Bubblegum Pink</option>
                <option value="mint_green">Mint Clay</option>
                <option value="sunny_yellow">Sunny Yellow</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Expression & Mood
              </label>
              <select
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="cheerful">Cheerful & Cute</option>
                <option value="curious">Curious Wide-Eyed</option>
                <option value="sleepy">Sleepy Gentle</option>
                <option value="mischievous">Playful Mischief</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-amber-600 via-rose-500 to-amber-500 hover:from-amber-700 hover:to-amber-600 active:scale-[0.99] text-white shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Sculpting Clay Character...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Sculpt Clay Character</span>
              </>
            )}
          </button>
        </div>

        {/* Right Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="p-4 rounded-2xl border border-slate-700/60 bg-slate-950 max-w-[460px] w-full flex items-center justify-center shadow-2xl">
                  <img
                    src={result.image_data}
                    alt={result.character}
                    className="max-h-[380px] w-auto drop-shadow-2xl transition-transform hover:scale-105 duration-300 rounded-xl"
                  />
                </div>
                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Texture: <span className="text-amber-400 font-medium capitalize">{result.clay_type}</span> • Character: <span className="text-slate-200 font-medium">{result.character}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-xl border border-slate-600/80 shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-400" />
                    Download Vector Model
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center mx-auto text-amber-500/80">
                  <Smile className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Sculpt</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Select your character type and material finish to sculpt custom stop-motion clay creations.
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
