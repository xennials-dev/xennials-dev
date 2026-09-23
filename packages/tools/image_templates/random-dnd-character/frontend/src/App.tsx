import React, { useState } from 'react';
import { Sparkles, Download, ShieldCheck, Dices, Shield, Sword, Scroll, Copy, Check } from 'lucide-react';
import { DndCharacterResponse } from './types';

export default function App() {
  const [race, setRace] = useState('');
  const [dndClass, setDndClass] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DndCharacterResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const races = ["High Elf", "Mountain Dwarf", "Tiefling", "Dragonborn", "Human", "Half-Orc", "Gnome", "Halfling"];
  const classes = ["Paladin", "Wizard", "Rogue", "Barbarian", "Druid", "Warlock", "Ranger", "Bard"];

  const handleGenerate = async (customRace?: string, customClass?: string) => {
    setLoading(true);
    try {
      const apiUrl = process.env.NODE_ENV === 'production' ? '/api/generate' : 'http://localhost:8044/api/generate';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          race: customRace !== undefined ? customRace : (race || undefined),
          dnd_class: customClass !== undefined ? customClass : (dndClass || undefined),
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
    a.download = `dnd-${result.name.toLowerCase()}-${result.race.toLowerCase()}-${result.dnd_class.toLowerCase()}.svg`;
    a.click();
  };

  const handleCopyStats = () => {
    if (!result) return;
    const text = `${result.name} - ${result.race} ${result.dnd_class} (${result.alignment})
STR: ${result.stats.STR} | DEX: ${result.stats.DEX} | CON: ${result.stats.CON}
INT: ${result.stats.INT} | WIS: ${result.stats.WIS} | CHA: ${result.stats.CHA}
HP: ${result.stats.CON + 8} | AC: ${10 + Math.floor((result.stats.DEX - 10) / 2) + 2}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0A0704] text-slate-100 flex flex-col font-sans selection:bg-amber-600/30">
      {/* Header */}
      <header className="border-b border-amber-950/40 bg-black/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-yellow-600 to-red-600 flex items-center justify-center shadow-lg shadow-amber-600/20">
            <Dices className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Random D&D Character Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">
                5e Tavern
              </span>
            </h1>
            <p className="text-xs text-slate-400">NPC & hero portrait generator with rolled 4d6 ability score matrices</p>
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
        <div className="lg:col-span-5 space-y-6 bg-amber-950/10 border border-amber-900/30 p-6 rounded-2xl backdrop-blur-xl shadow-xl">
          <div>
            <label className="text-xs font-semibold text-amber-400 uppercase tracking-wider block mb-2">
              Tavern Quick Rolls
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => { setRace('High Elf'); setDndClass('Wizard'); handleGenerate('High Elf', 'Wizard'); }}
                className="px-3 py-2 text-xs font-medium bg-amber-950/30 hover:bg-amber-900/50 hover:border-amber-500/40 border border-amber-800/40 rounded-xl text-amber-200 transition-all text-center truncate"
              >
                Elf Wizard
              </button>
              <button
                onClick={() => { setRace('Mountain Dwarf'); setDndClass('Barbarian'); handleGenerate('Mountain Dwarf', 'Barbarian'); }}
                className="px-3 py-2 text-xs font-medium bg-amber-950/30 hover:bg-amber-900/50 hover:border-amber-500/40 border border-amber-800/40 rounded-xl text-amber-200 transition-all text-center truncate"
              >
                Dwarf Barbarian
              </button>
              <button
                onClick={() => { setRace('Tiefling'); setDndClass('Warlock'); handleGenerate('Tiefling', 'Warlock'); }}
                className="px-3 py-2 text-xs font-medium bg-amber-950/30 hover:bg-amber-900/50 hover:border-amber-500/40 border border-amber-800/40 rounded-xl text-amber-200 transition-all text-center truncate"
              >
                Tiefling Warlock
              </button>
              <button
                onClick={() => { setRace('Human'); setDndClass('Paladin'); handleGenerate('Human', 'Paladin'); }}
                className="px-3 py-2 text-xs font-medium bg-amber-950/30 hover:bg-amber-900/50 hover:border-amber-500/40 border border-amber-800/40 rounded-xl text-amber-200 transition-all text-center truncate"
              >
                Human Paladin
              </button>
              <button
                onClick={() => { setRace('Halfling'); setDndClass('Rogue'); handleGenerate('Halfling', 'Rogue'); }}
                className="px-3 py-2 text-xs font-medium bg-amber-950/30 hover:bg-amber-900/50 hover:border-amber-500/40 border border-amber-800/40 rounded-xl text-amber-200 transition-all text-center truncate"
              >
                Halfling Rogue
              </button>
              <button
                onClick={() => { setRace('Dragonborn'); setDndClass('Paladin'); handleGenerate('Dragonborn', 'Paladin'); }}
                className="px-3 py-2 text-xs font-medium bg-amber-950/30 hover:bg-amber-900/50 hover:border-amber-500/40 border border-amber-800/40 rounded-xl text-amber-200 transition-all text-center truncate"
              >
                Dragonborn Knight
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Race (Optional)
              </label>
              <select
                value={race}
                onChange={(e) => setRace(e.target.value)}
                className="w-full bg-black/60 border border-amber-900/40 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="">Any / Completely Random</option>
                {races.map((r, i) => (
                  <option key={i} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Class (Optional)
              </label>
              <select
                value={dndClass}
                onChange={(e) => setDndClass(e.target.value)}
                className="w-full bg-black/60 border border-amber-900/40 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="">Any / Completely Random</option>
                {classes.map((c, i) => (
                  <option key={i} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={() => handleGenerate()}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 hover:from-amber-700 hover:to-yellow-700 active:scale-[0.99] text-white shadow-lg shadow-amber-600/30 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Rolling 4d6 Stat Dice...</span>
              </>
            ) : (
              <>
                <Dices className="w-4 h-4" />
                <span>Roll Random D&D Hero</span>
              </>
            )}
          </button>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-amber-950/10 border border-amber-900/30 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="p-3 rounded-2xl border border-amber-900/40 bg-black/90 max-w-[440px] w-full flex items-center justify-center shadow-2xl">
                  <img
                    src={result.image_data}
                    alt={result.name}
                    className="max-h-[460px] w-auto drop-shadow-2xl transition-transform hover:scale-[1.02] duration-300 rounded-xl"
                  />
                </div>
                <div className="flex items-center gap-4 w-full justify-between border-t border-amber-950/60 pt-4 px-2">
                  <button
                    onClick={handleCopyStats}
                    className="flex items-center gap-2 px-3 py-2 bg-amber-950/40 hover:bg-amber-900/50 text-xs font-semibold text-amber-300 rounded-xl border border-amber-800/40 transition-all active:scale-95"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied Stats!' : 'Copy Statblock'}</span>
                  </button>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-500 text-xs font-semibold text-white rounded-xl shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Parchment Card
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-amber-950/30 border border-amber-900/40 flex items-center justify-center mx-auto text-amber-500">
                  <Scroll className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Tavern Questboard Waiting</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Click "Roll Random D&D Hero" to generate character cards with 4d6 ability scores and heraldry.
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
