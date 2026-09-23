import React, { useState } from 'react';
import { Sparkles, Download, ShieldCheck, Box, Tag, Award, PackageCheck } from 'lucide-react';
import { ActionFigureResponse } from './types';

export default function App() {
  const [characterName, setCharacterName] = useState('COMMANDER VORTEX');
  const [packagingStyle, setPackagingStyle] = useState('retro_80s');
  const [toyScale, setToyScale] = useState('3.75 inch');
  const [accessory, setAccessory] = useState('plasma_rifle');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ActionFigureResponse | null>(null);

  const presets = [
    { title: '80s Space Hero', style: 'retro_80s', scale: '3.75 inch', name: 'COMMANDER VORTEX' },
    { title: 'Japanese Mecha', style: 'mecha_japan', scale: '6 inch', name: 'UNIT-09 PILOT' },
    { title: 'Black Series Sith', style: 'modern_black', scale: '6 inch', name: 'LORD MALAKOR' },
    { title: 'Cyberpunk Enforcer', style: 'cyber_neon', scale: '7 inch deluxe', name: 'CYBER ENFORCER' },
    { title: 'Galactic Mercenary', style: 'retro_80s', scale: '3.75 inch', name: 'BOUNTY HUNTER KREX' },
    { title: 'Neon Shadow Ninja', style: 'cyber_neon', scale: '6 inch', name: 'SHADOW SHINOBI' },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const apiUrl = process.env.NODE_ENV === 'production' ? '/api/generate' : 'http://localhost:8042/api/generate';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          character_name: characterName,
          packaging_style: packagingStyle,
          toy_scale: toyScale,
          accessory,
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
    a.download = `figure-${characterName.toLowerCase().replace(/\s+/g, '-')}.svg`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#07060C] text-slate-100 flex flex-col font-sans selection:bg-amber-500/30">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-600 to-purple-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Box className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Action Figure Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">
                Mint-on-Card
              </span>
            </h1>
            <p className="text-xs text-slate-400">Collector blister packaging & articulated toy concept designer</p>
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
              Collector Presets
            </label>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setCharacterName(p.name);
                    setPackagingStyle(p.style);
                    setToyScale(p.scale);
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
              Character Name on Card
            </label>
            <input
              type="text"
              value={characterName}
              onChange={(e) => setCharacterName(e.target.value)}
              placeholder="e.g. COMMANDER VORTEX"
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/80 transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Card Packaging Era
              </label>
              <select
                value={packagingStyle}
                onChange={(e) => setPackagingStyle(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="retro_80s">80s Vintage Kenner Card</option>
                <option value="mecha_japan">Japanese Import Mecha</option>
                <option value="modern_black">Modern Black Series Collector</option>
                <option value="cyber_neon">Cyberpunk Neon Limited</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Toy Scale
              </label>
              <select
                value={toyScale}
                onChange={(e) => setToyScale(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="3.75 inch">3.75" Vintage Scale</option>
                <option value="6 inch">6" Collector Scale</option>
                <option value="7 inch deluxe">7" Deluxe Armored</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Tray Accessory
            </label>
            <select
              value={accessory}
              onChange={(e) => setAccessory(e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
            >
              <option value="plasma_rifle">Heavy Plasma Cannon</option>
              <option value="energy_sword">Twin Photon Energy Blades</option>
              <option value="jetpack">Modular Flight Jetpack</option>
              <option value="relic">Alien Power Relic Matrix</option>
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-amber-500 via-rose-600 to-purple-600 hover:from-amber-600 hover:to-purple-700 active:scale-[0.99] text-white shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Thermoforming Blister Bubble...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Action Figure</span>
              </>
            )}
          </button>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="p-3 rounded-2xl border border-slate-800 bg-black max-w-[420px] w-full flex items-center justify-center shadow-2xl">
                  <img
                    src={result.image_data}
                    alt={result.character_name}
                    className="max-h-[460px] w-auto drop-shadow-2xl transition-transform hover:scale-[1.02] duration-300 rounded-xl"
                  />
                </div>
                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Scale: <span className="text-amber-400 font-medium capitalize">{result.toy_scale}</span> • Figure: <span className="text-slate-200 font-medium">{result.character_name}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-xl border border-amber-500/40 shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-400" />
                    Download Blister Pack SVG
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-amber-950/20 border border-amber-900/30 flex items-center justify-center mx-auto text-amber-400">
                  <PackageCheck className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Package Figure</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Enter character name, scale, and retro packaging era to mock up mint-on-card collectible toys.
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
