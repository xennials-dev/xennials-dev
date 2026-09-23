import React, { useState } from 'react';
import { Sparkles, Download, ShieldCheck, Sun, Grid, Flame } from 'lucide-react';
import { GlassArtResponse } from './types';

export default function App() {
  const [subject, setSubject] = useState('Cathedral Rosette of the Sun');
  const [windowType, setWindowType] = useState('gothic_rose');
  const [leadThickness, setLeadThickness] = useState('medium');
  const [palette, setPalette] = useState('cathedral_jewel');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GlassArtResponse | null>(null);

  const presets = [
    { title: 'Sun Rosette', palette: 'cathedral_jewel', subject: 'Cathedral Rosette of the Radiant Sun' },
    { title: 'Tiffany Floral', palette: 'art_nouveau', subject: 'Tiffany Water Lily & Dragonfly Glass' },
    { title: 'Emerald Grove', palette: 'emerald_forest', subject: 'Sacred Emerald Forest & Oak Tree Glass' },
    { title: 'Sapphire Night', palette: 'celestial_sapphire', subject: 'Celestial Moon & Sapphire Constellation' },
    { title: 'Archangel Wings', palette: 'cathedral_jewel', subject: 'Luminescent Archangel Wings in Ruby Glass' },
    { title: 'Gothic Rose', palette: 'art_nouveau', subject: 'Gothic Notre Dame Rosette Window' },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const apiUrl = process.env.NODE_ENV === 'production' ? '/api/generate' : 'http://localhost:8040/api/generate';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          window_type: windowType,
          lead_thickness: leadThickness,
          palette,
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
    a.download = `stained-glass-${subject.toLowerCase().replace(/\s+/g, '-')}.svg`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#07080F] text-slate-100 flex flex-col font-sans selection:bg-amber-500/30">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Sun className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Glass Art Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">
                Cathedral Edition
              </span>
            </h1>
            <p className="text-xs text-slate-400">Backlit stained glass, rosette & leaded mosaic window designer</p>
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
              Window Presets
            </label>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setSubject(p.subject);
                    setPalette(p.palette);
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
              Window Subject & Inscription
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Cathedral Rosette of the Sun..."
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/80 transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Window Architecture
              </label>
              <select
                value={windowType}
                onChange={(e) => setWindowType(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="gothic_rose">Gothic Rosette Window</option>
                <option value="lancet_arch">Pointed Lancet Arch</option>
                <option value="tiffany_panel">Art Nouveau Tiffany Panel</option>
                <option value="geometric_oculus">Sacred Oculus Ring</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Lead Came Width
              </label>
              <select
                value={leadThickness}
                onChange={(e) => setLeadThickness(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="heavy">Heavy Dark Cames (5mm)</option>
                <option value="medium">Classic Leaded (3.5mm)</option>
                <option value="thin">Fine Copper Foil (2mm)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Jewel-Tone Palette
            </label>
            <select
              value={palette}
              onChange={(e) => setPalette(e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
            >
              <option value="cathedral_jewel">Cathedral Jewel (Ruby, Cobalt & Amber)</option>
              <option value="art_nouveau">Art Nouveau (Teal, Ochre & Coral)</option>
              <option value="emerald_forest">Emerald Sacred Grove (Forest Greens)</option>
              <option value="celestial_sapphire">Celestial Sapphire (Deep Blue Prisms)</option>
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-amber-500 via-rose-600 to-indigo-600 hover:from-amber-600 hover:to-indigo-700 active:scale-[0.99] text-white shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Cutting & Leading Glass Panes...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Stained Glass</span>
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
                    alt={result.subject}
                    className="max-h-[400px] w-auto drop-shadow-2xl transition-transform hover:scale-105 duration-300 rounded-xl"
                  />
                </div>
                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Lead: <span className="text-amber-400 font-medium capitalize">{result.lead_thickness}</span> • Subject: <span className="text-slate-200 font-medium">{result.subject}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-xl border border-slate-600/80 shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-400" />
                    Download Window SVG
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-amber-950/20 border border-amber-900/30 flex items-center justify-center mx-auto text-amber-400">
                  <Sun className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Awaiting Sunlight Projection</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Select your architectural style and jewel colors to craft luminous stained-glass artwork.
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
