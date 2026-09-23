import React, { useState } from 'react';
import { Sparkles, Download, ShieldCheck, Disc3, Music2, AlertTriangle, Layers } from 'lucide-react';
import { AlbumCoverResponse } from './types';

export default function App() {
  const [artistName, setArtistName] = useState('AURA SOUNDSYSTEM');
  const [albumTitle, setAlbumTitle] = useState('MIDNIGHT HORIZON');
  const [genre, setGenre] = useState('synthwave');
  const [includeParental, setIncludeParental] = useState(true);
  const [textureOverlay, setTextureOverlay] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AlbumCoverResponse | null>(null);

  const presets = [
    { title: 'Synthwave Night', artist: 'NEON PROTOCOL', album: 'CYBER DRIVE 1984', genre: 'synthwave' },
    { title: 'Dark Ambient', artist: 'NULL VOID', album: 'ECHOS OF THE ABYSS', genre: 'dark_ambient' },
    { title: 'Golden Era Rap', artist: 'SUBWAY CHRONICLES', album: 'BROOKLYN RHYMES', genre: 'hiphop' },
    { title: 'Berlin Techno', artist: 'KRAFTWERK 99', album: 'INDUSTRIAL FREQUENCY', genre: 'techno' },
    { title: 'Indie Rock', artist: 'THE VELVET PINES', album: 'AUTUMN AFTERGLOW', genre: 'indie_rock' },
    { title: 'Chillwave Beats', artist: 'SOLAR DREAMS', album: 'COASTAL SUNSET', genre: 'synthwave' },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const apiUrl = process.env.NODE_ENV === 'production' ? '/api/generate' : 'http://localhost:8037/api/generate';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          artist_name: artistName,
          album_title: albumTitle,
          genre,
          include_parental: includeParental,
          texture_overlay: textureOverlay,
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
    a.download = `cover-${artistName.toLowerCase().replace(/\s+/g, '-')}-${albumTitle.toLowerCase().replace(/\s+/g, '-')}.svg`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#07080D] text-slate-100 flex flex-col font-sans selection:bg-amber-500/30">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-500/20">
            <Disc3 className="w-5 h-5 text-white animate-spin [animation-duration:8s]" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Album Cover Maker
              <span className="text-xs px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 font-mono">
                Master 3000px
              </span>
            </h1>
            <p className="text-xs text-slate-400">Vinyl LP, single release & streaming cover art designer</p>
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
              Release Presets
            </label>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setArtistName(p.artist);
                    setAlbumTitle(p.album);
                    setGenre(p.genre);
                  }}
                  className="px-3 py-2 text-xs font-medium bg-slate-800/70 hover:bg-rose-500/20 hover:border-rose-500/30 border border-slate-700/60 rounded-xl text-slate-300 transition-all text-center truncate"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Artist / Band Name
              </label>
              <input
                type="text"
                value={artistName}
                onChange={(e) => setArtistName(e.target.value)}
                placeholder="e.g. AURA SOUNDSYSTEM"
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Album / EP Title
              </label>
              <input
                type="text"
                value={albumTitle}
                onChange={(e) => setAlbumTitle(e.target.value)}
                placeholder="e.g. MIDNIGHT HORIZON"
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Musical Genre Aesthetic
            </label>
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
            >
              <option value="synthwave">Synthwave / Outrun Neon</option>
              <option value="dark_ambient">Dark Ambient / Drone / Post-Rock</option>
              <option value="hiphop">Boom-Bap / Trap / Urban</option>
              <option value="techno">Industrial / Minimal Techno</option>
              <option value="indie_rock">Indie Rock / Lo-Fi Vintage</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <label className="flex items-center gap-2 cursor-pointer bg-slate-950/80 border border-slate-700/80 px-3 py-2.5 rounded-xl hover:border-slate-600 transition-all">
              <input
                type="checkbox"
                checked={includeParental}
                onChange={(e) => setIncludeParental(e.target.checked)}
                className="rounded border-slate-700 text-rose-500 focus:ring-rose-500"
              />
              <span className="text-xs text-slate-300 font-medium">Parental Advisory</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer bg-slate-950/80 border border-slate-700/80 px-3 py-2.5 rounded-xl hover:border-slate-600 transition-all">
              <input
                type="checkbox"
                checked={textureOverlay}
                onChange={(e) => setTextureOverlay(e.target.checked)}
                className="rounded border-slate-700 text-rose-500 focus:ring-rose-500"
              />
              <span className="text-xs text-slate-300 font-medium">Vinyl Groove Rings</span>
            </label>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-rose-500 via-amber-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 active:scale-[0.99] text-white shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Designing Master Artwork...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Album Cover</span>
              </>
            )}
          </button>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="p-2 rounded-2xl border border-slate-700/60 bg-black max-w-[460px] w-full flex items-center justify-center shadow-2xl">
                  <img
                    src={result.image_data}
                    alt={result.album_title}
                    className="aspect-square w-full h-auto drop-shadow-2xl transition-transform hover:scale-[1.02] duration-300 rounded-xl"
                  />
                </div>
                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Genre: <span className="text-rose-400 font-medium uppercase">{result.genre}</span> • Title: <span className="text-slate-200 font-medium">{result.album_title}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-xl border border-slate-600/80 shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5 text-rose-400" />
                    Download Cover SVG
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-rose-950/20 border border-rose-900/30 flex items-center justify-center mx-auto text-rose-400">
                  <Music2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Ready to Press Album</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Enter artist and title details to design high-impact streaming and vinyl cover artwork.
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
