import React, { useState } from 'react';
import { Sparkles, Download, ShieldCheck, Droplets, Brush, Palette } from 'lucide-react';
import { WatercolorResponse } from './types';

export default function App() {
  const [subject, setSubject] = useState('Misty Mountain Lake at Sunrise');
  const [style, setStyle] = useState('wet_on_wet');
  const [paperGrain, setPaperGrain] = useState('cold_press');
  const [pigmentPalette, setPigmentPalette] = useState('coastal_marine');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<WatercolorResponse | null>(null);

  const presets = [
    { title: 'Mountain Lake', palette: 'coastal_marine', subject: 'Misty Alpine Lake with Distant Peaks' },
    { title: 'Wild Botanicals', palette: 'botanical', subject: 'Eucalyptus & Fern Leaves Botanical Study' },
    { title: 'Twilight Glow', palette: 'twilight_sunset', subject: 'Lavender Field Under Violet Twilight' },
    { title: 'Tuscan Villa', palette: 'earth_ochre', subject: 'Rustic Tuscan Stone Villa on Sunlit Hill' },
    { title: 'Coastal Waves', palette: 'coastal_marine', subject: 'Crashing Emerald Ocean Surf & Sea Foam' },
    { title: 'Autumn Forest', palette: 'earth_ochre', subject: 'Golden Birch Trees in Whispering Forest' },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const apiUrl = process.env.NODE_ENV === 'production' ? '/api/generate' : 'http://localhost:8038/api/generate';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          style,
          paper_grain: paperGrain,
          pigment_palette: pigmentPalette,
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
    a.download = `watercolor-${subject.toLowerCase().replace(/\s+/g, '-')}.svg`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#090C14] text-slate-100 flex flex-col font-sans selection:bg-teal-500/30">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 via-cyan-500 to-rose-400 flex items-center justify-center shadow-lg shadow-teal-500/20">
            <Droplets className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Watercolor Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 font-mono">
                Wet-on-Wet
              </span>
            </h1>
            <p className="text-xs text-slate-400">Artisan watercolor wash & pigment bleeding studio</p>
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
              Artisan Motifs
            </label>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setSubject(p.subject);
                    setPigmentPalette(p.palette);
                  }}
                  className="px-3 py-2 text-xs font-medium bg-slate-800/70 hover:bg-teal-500/20 hover:border-teal-500/30 border border-slate-700/60 rounded-xl text-slate-300 transition-all text-center truncate"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Painting Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Misty Mountain Lake at Sunrise..."
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-500/80 focus:ring-1 focus:ring-teal-500/80 transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Wash Technique
              </label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-teal-500"
              >
                <option value="wet_on_wet">Wet-on-Wet Fluid Bleed</option>
                <option value="dry_brush">Dry Brush Expressive Grain</option>
                <option value="salt_bloom">Salt Crystallization Bloom</option>
                <option value="glazing">Layered Glazing Washes</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Fine Paper Texture
              </label>
              <select
                value={paperGrain}
                onChange={(e) => setPaperGrain(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-teal-500"
              >
                <option value="cold_press">300gsm Cold-Press Rough</option>
                <option value="rough_handmade">Handmade Deckled Edge</option>
                <option value="hot_press">Smooth Hot-Press Satin</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Pigment Palette
            </label>
            <select
              value={pigmentPalette}
              onChange={(e) => setPigmentPalette(e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-teal-500"
            >
              <option value="coastal_marine">Coastal Marine & Cerulean Wash</option>
              <option value="botanical">Sap Green & Terracotta Botanical</option>
              <option value="twilight_sunset">Violet & Rose Twilight Sunset</option>
              <option value="earth_ochre">Raw Umber & Earth Ochre</option>
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-teal-500 via-cyan-500 to-rose-400 hover:from-teal-600 hover:to-rose-500 active:scale-[0.99] text-white shadow-lg shadow-teal-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Blending Pigment Washes...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Paint Watercolor Piece</span>
              </>
            )}
          </button>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="p-3 rounded-2xl border border-slate-700/60 bg-stone-900 max-w-[460px] w-full flex items-center justify-center shadow-2xl">
                  <img
                    src={result.image_data}
                    alt={result.subject}
                    className="max-h-[380px] w-auto drop-shadow-2xl transition-transform hover:scale-105 duration-300 rounded-xl"
                  />
                </div>
                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Technique: <span className="text-teal-400 font-medium capitalize">{result.style.replace(/_/g, ' ')}</span> • Subject: <span className="text-slate-200 font-medium">{result.subject}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-xl border border-slate-600/80 shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5 text-teal-400" />
                    Download Painting SVG
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-teal-950/20 border border-teal-900/30 flex items-center justify-center mx-auto text-teal-400">
                  <Brush className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Clean Canvas Prepared</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Select your scene and watercolor wash technique to paint organic translucent artwork.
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
