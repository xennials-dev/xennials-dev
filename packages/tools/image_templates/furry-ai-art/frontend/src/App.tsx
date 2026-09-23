import React, { useState } from 'react';
import { Sparkles, Download, ShieldCheck, Heart, User, Shirt, Palette } from 'lucide-react';
import { FurryArtResponse } from './types';

export default function App() {
  const [characterName, setCharacterName] = useState('KAIZEN');
  const [species, setSpecies] = useState('arctic_wolf');
  const [primaryFur, setPrimaryFur] = useState('arctic_wolf');
  const [expression, setExpression] = useState('confident');
  const [outfit, setOutfit] = useState('cyber_hoodie');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FurryArtResponse | null>(null);

  const presets = [
    { title: 'Arctic Wolf', name: 'KAIZEN', species: 'arctic_wolf', fur: 'arctic_wolf' },
    { title: 'Fire Fox', name: 'EMBER', species: 'red_fox', fur: 'fire_fox' },
    { title: 'Shadow Panther', name: 'NYX', species: 'panther', fur: 'shadow_panther' },
    { title: 'Cyber Protogen', name: 'UNIT-7', species: 'protogen', fur: 'cyber_protogen' },
    { title: 'Golden Lab', name: 'BARNABY', species: 'canine', fur: 'golden_retriever' },
    { title: 'Neon Fen', name: 'PIXEL', species: 'fennec_fox', fur: 'fire_fox' },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const apiUrl = process.env.NODE_ENV === 'production' ? '/api/generate' : 'http://localhost:8043/api/generate';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          character_name: characterName,
          species,
          primary_fur: primaryFur,
          expression,
          outfit,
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
    a.download = `furry-${characterName.toLowerCase().replace(/\s+/g, '-')}.svg`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#07060E] text-slate-100 flex flex-col font-sans selection:bg-purple-500/30">
      {/* Header */}
      <header className="border-b border-purple-950/40 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-600/20">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Furry AI Art Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 font-mono">
                Anthro Studio
              </span>
            </h1>
            <p className="text-xs text-slate-400">Anthropomorphic character concepts & reference sheet portraits</p>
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
              Character Presets
            </label>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setCharacterName(p.name);
                    setSpecies(p.species);
                    setPrimaryFur(p.fur);
                  }}
                  className="px-3 py-2 text-xs font-medium bg-slate-800/70 hover:bg-purple-500/20 hover:border-purple-500/30 border border-slate-700/60 rounded-xl text-slate-300 transition-all text-center truncate"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Character Name
            </label>
            <input
              type="text"
              value={characterName}
              onChange={(e) => setCharacterName(e.target.value)}
              placeholder="e.g. KAIZEN"
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/80 focus:ring-1 focus:ring-purple-500/80 transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Anthro Species
              </label>
              <select
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="arctic_wolf">Wolf / Canine</option>
                <option value="red_fox">Fox / Vulpine</option>
                <option value="panther">Big Cat / Feline</option>
                <option value="protogen">Protogen Cyborg</option>
                <option value="fennec_fox">Fennec Fox</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Fur & Coat Palette
              </label>
              <select
                value={primaryFur}
                onChange={(e) => setPrimaryFur(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="arctic_wolf">Arctic Silver & Ice Blue</option>
                <option value="fire_fox">Rust Orange & White Chest</option>
                <option value="shadow_panther">Midnight Black & Amber</option>
                <option value="cyber_protogen">Cyber Synth Carbon & Cyan</option>
                <option value="golden_retriever">Honey Gold Warm</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Expression
              </label>
              <select
                value={expression}
                onChange={(e) => setExpression(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="confident">Confident & Smirk</option>
                <option value="playful">Playful Blep / Happy</option>
                <option value="fierce">Fierce & Serious</option>
                <option value="gentle">Gentle & Curious</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Outfit / Attire
              </label>
              <select
                value={outfit}
                onChange={(e) => setOutfit(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="cyber_hoodie">Techwear Cyber Hoodie</option>
                <option value="bomber_jacket">Vintage Leather Bomber</option>
                <option value="bandana">Rogue Bandana & Scarf</option>
                <option value="formal_suit">Tailored Velvet Suit</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-500 hover:from-purple-700 hover:to-indigo-600 active:scale-[0.99] text-white shadow-lg shadow-purple-600/25 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Synthesizing Anthro Character...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Furry Art</span>
              </>
            )}
          </button>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="p-3 rounded-2xl border border-slate-700/60 bg-black max-w-[460px] w-full flex items-center justify-center shadow-2xl">
                  <img
                    src={result.image_data}
                    alt={result.character_name}
                    className="max-h-[400px] w-auto drop-shadow-2xl transition-transform hover:scale-105 duration-300 rounded-xl"
                  />
                </div>
                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Species: <span className="text-purple-400 font-medium capitalize">{result.species.replace(/_/g, ' ')}</span> • Name: <span className="text-slate-200 font-medium">{result.character_name}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-xl border border-purple-500/40 shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5 text-purple-400" />
                    Download Portrait SVG
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-purple-950/20 border border-purple-900/30 flex items-center justify-center mx-auto text-purple-400">
                  <User className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready for Synthesis</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Select character species, fur palette, and attire to generate custom anthropomorphic portraits.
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
