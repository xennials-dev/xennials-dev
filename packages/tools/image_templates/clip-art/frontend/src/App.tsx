import React, { useState } from 'react';
import { Sparkles, Download, Layers, ShieldCheck, Palette, Scissors } from 'lucide-react';
import { ClipArtResponse } from './types';

export default function App() {
  const [subject, setSubject] = useState('Cute Coffee Cup');
  const [category, setCategory] = useState('objects');
  const [outlineWeight, setOutlineWeight] = useState('bold');
  const [colorPalette, setColorPalette] = useState('vibrant');
  const [bgTransparent, setBgTransparent] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ClipArtResponse | null>(null);

  const presets = [
    { title: 'Cute Coffee', category: 'food', subject: 'Cute Coffee Cup' },
    { title: 'Retro Rocket', category: 'tech', subject: 'Retro Rocket Ship' },
    { title: 'Happy Avocado', category: 'food', subject: 'Smiling Avocado' },
    { title: 'Magic Wand', category: 'objects', subject: 'Sparkling Magic Wand' },
    { title: 'Friendly Robot', category: 'tech', subject: 'Cute Friendly Robot' },
    { title: 'Tropical Palm', category: 'nature', subject: 'Tropical Palm Tree' },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const apiUrl = process.env.NODE_ENV === 'production' ? '/api/generate' : 'http://localhost:8033/api/generate';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          category,
          outline_weight: outlineWeight,
          color_palette: colorPalette,
          bg_transparent: bgTransparent,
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
    a.download = `clip-art-${subject.toLowerCase().replace(/\s+/g, '-')}.svg`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 flex flex-col font-sans selection:bg-rose-500/30">
      {/* Top Navigation */}
      <header className="border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-500 flex items-center justify-center shadow-lg shadow-rose-500/20">
            <Scissors className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Clip Art Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 font-mono">
                v1.0 Local
              </span>
            </h1>
            <p className="text-xs text-slate-400">Isolated vector illustrations & sticker assets</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Air-Gapped & Offline</span>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl backdrop-blur-xl shadow-xl">
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Quick Presets
            </label>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setSubject(p.subject);
                    setCategory(p.category);
                  }}
                  className="px-3 py-2 text-xs font-medium bg-slate-800/70 hover:bg-rose-500/20 hover:border-rose-500/30 border border-slate-700/60 rounded-xl text-slate-300 transition-all text-center truncate"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Subject Description
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Cute Space Cat, Vintage Camera..."
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500/80 focus:ring-1 focus:ring-rose-500/80 transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
              >
                <option value="objects">Objects & Icons</option>
                <option value="characters">Characters</option>
                <option value="food">Food & Drink</option>
                <option value="nature">Nature & Plants</option>
                <option value="tech">Tech & Sci-Fi</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Outline Style
              </label>
              <select
                value={outlineWeight}
                onChange={(e) => setOutlineWeight(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
              >
                <option value="bold">Bold Sticker Outline</option>
                <option value="medium">Medium Border</option>
                <option value="thin">Delicate Thin</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Color Palette
              </label>
              <select
                value={colorPalette}
                onChange={(e) => setColorPalette(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
              >
                <option value="vibrant">Vibrant Pop</option>
                <option value="pastel">Soft Pastel</option>
                <option value="flat">Clean Flat</option>
                <option value="monochrome">Monochrome</option>
              </select>
            </div>

            <div className="flex flex-col justify-end">
              <label className="flex items-center gap-2 cursor-pointer bg-slate-950/80 border border-slate-700/80 px-3 py-2.5 rounded-xl hover:border-slate-600 transition-all">
                <input
                  type="checkbox"
                  checked={bgTransparent}
                  onChange={(e) => setBgTransparent(e.target.checked)}
                  className="rounded border-slate-700 text-rose-500 focus:ring-rose-500"
                />
                <span className="text-xs text-slate-300 font-medium">Transparent BG</span>
              </label>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 active:scale-[0.99] text-white shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Synthesizing Clip Art...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Clip Art</span>
              </>
            )}
          </button>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="p-4 rounded-2xl border border-slate-700/60 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] max-w-[440px] w-full flex items-center justify-center shadow-inner">
                  <img
                    src={result.image_data}
                    alt={result.subject}
                    className="max-h-[380px] w-auto drop-shadow-2xl transition-transform hover:scale-105 duration-300"
                  />
                </div>
                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Format: <span className="text-slate-200 font-mono uppercase font-medium">{result.format}</span> • Subject: <span className="text-slate-200 font-medium">{result.subject}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-xl border border-slate-600/80 shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5 text-rose-400" />
                    Download SVG
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center mx-auto text-slate-500">
                  <Palette className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready for Clip Art Synthesis</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Select a preset or enter your subject description to produce vector illustrations with clean outlines.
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
