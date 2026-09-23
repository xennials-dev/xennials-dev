import React, { useState } from 'react';
import { Sparkles, Moon, Sun, Download, RefreshCw, ShieldCheck, Clock, Compass, Layers } from 'lucide-react';
import { ZodiacSign, CardStyle, CardAspectRatio, ZodiacCardResponse } from './types';

const ZODIAC_SIGNS: { id: ZodiacSign; label: string; element: string; dates: string; symbol: string }[] = [
  { id: 'aries', label: 'Aries', element: 'Fire', dates: 'Mar 21 - Apr 19', symbol: '♈' },
  { id: 'taurus', label: 'Taurus', element: 'Earth', dates: 'Apr 20 - May 20', symbol: '♉' },
  { id: 'gemini', label: 'Gemini', element: 'Air', dates: 'May 21 - Jun 20', symbol: '♊' },
  { id: 'cancer', label: 'Cancer', element: 'Water', dates: 'Jun 21 - Jul 22', symbol: '♋' },
  { id: 'leo', label: 'Leo', element: 'Fire', dates: 'Jul 23 - Aug 22', symbol: '♌' },
  { id: 'virgo', label: 'Virgo', element: 'Earth', dates: 'Aug 23 - Sep 22', symbol: '♍' },
  { id: 'libra', label: 'Libra', element: 'Air', dates: 'Sep 23 - Oct 22', symbol: '♎' },
  { id: 'scorpio', label: 'Scorpio', element: 'Water', dates: 'Oct 23 - Nov 21', symbol: '♏' },
  { id: 'sagittarius', label: 'Sagittarius', element: 'Fire', dates: 'Nov 22 - Dec 21', symbol: '♐' },
  { id: 'capricorn', label: 'Capricorn', element: 'Earth', dates: 'Dec 22 - Jan 19', symbol: '♑' },
  { id: 'aquarius', label: 'Aquarius', element: 'Air', dates: 'Jan 20 - Feb 18', symbol: '♒' },
  { id: 'pisces', label: 'Pisces', element: 'Water', dates: 'Feb 19 - Mar 20', symbol: '♓' },
];

const CARD_STYLES: { id: CardStyle; label: string; desc: string; gradient: string }[] = [
  { id: 'gold_art_nouveau', label: 'Gold Foil Art Nouveau', desc: 'Gilded Mucha borders & botanical filigree', gradient: 'from-amber-400 to-yellow-600' },
  { id: 'celestial_nebula', label: 'Celestial Nebula', desc: 'Cosmic deep space glow & starlight dust', gradient: 'from-purple-600 to-sky-400' },
  { id: 'sacred_geometry', label: 'Sacred Geometry', desc: 'Clean geometric line art & occult constellations', gradient: 'from-teal-400 to-indigo-600' },
  { id: 'vintage_woodcut', label: 'Vintage Woodcut', desc: 'Renaissance Dürer etching on aged parchment', gradient: 'from-stone-600 to-amber-800' },
  { id: 'cyberpunk_constellation', label: 'Cyberpunk Neon', desc: 'Glowing holographic wireframe cyber runes', gradient: 'from-fuchsia-500 to-cyan-400' },
];

export default function App() {
  const [zodiacSign, setZodiacSign] = useState<ZodiacSign>('leo');
  const [cardStyle, setCardStyle] = useState<CardStyle>('gold_art_nouveau');
  const [cardTitle, setCardTitle] = useState('Leo - The Solar Monarch');
  const [aspectRatio, setAspectRatio] = useState<CardAspectRatio>('2:3');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ZodiacCardResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8013/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          zodiac_sign: zodiacSign,
          card_style: cardStyle,
          card_title: cardTitle,
          aspect_ratio: aspectRatio
        })
      });

      if (!response.ok) {
        throw new Error(`Card generation failed with HTTP status ${response.status}`);
      }

      const data: ZodiacCardResponse = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local zodiac generator engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-400 to-purple-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Moon className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-amber-200 to-purple-400 bg-clip-text text-transparent">
              Zodiac Card Generator
            </h1>
            <p className="text-xs text-slate-400">Tool #14 &bull; Xennials Local AI Studio</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            100% Local Air-Gapped (Private)
          </span>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form Panel */}
        <section className="lg:col-span-5 flex flex-col gap-6 bg-[#0f172a]/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
          <form onSubmit={handleGenerate} className="flex flex-col gap-5">
            {/* 12 Zodiac Signs Grid */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Astrological Sign
              </label>
              <div className="grid grid-cols-3 gap-2">
                {ZODIAC_SIGNS.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => {
                      setZodiacSign(z.id);
                      setCardTitle(`${z.label} - The ${z.element} Aspect`);
                    }}
                    className={`p-2.5 rounded-xl border text-left flex flex-col gap-0.5 transition ${
                      zodiacSign === z.id
                        ? 'border-amber-500 bg-amber-500/15 text-amber-200'
                        : 'border-white/5 bg-[#0b0f19] text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold">{z.symbol}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-slate-400">{z.element}</span>
                    </div>
                    <span className="text-xs font-semibold mt-1">{z.label}</span>
                    <span className="text-[9px] text-slate-500 truncate">{z.dates}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Card Aesthetic Styles */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Card Art Aesthetic
              </label>
              <div className="grid grid-cols-1 gap-2">
                {CARD_STYLES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setCardStyle(s.id)}
                    className={`p-3 rounded-xl border text-left flex items-center gap-3 transition ${
                      cardStyle === s.id
                        ? 'border-amber-500 bg-amber-500/10 text-white'
                        : 'border-white/5 bg-[#0b0f19] text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${s.gradient} flex-shrink-0 shadow-sm`} />
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-semibold text-slate-200 block">{s.label}</span>
                      <p className="text-[11px] text-slate-400 truncate">{s.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Banner Title */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Inscribed Card Banner (Optional)
              </label>
              <input
                type="text"
                value={cardTitle}
                onChange={(e) => setCardTitle(e.target.value)}
                placeholder="e.g. Leo - The Solar Monarch"
                className="w-full bg-[#0b0f19] border border-white/10 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition"
              />
            </div>

            {/* Aspect Ratio */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Aspect Ratio
              </label>
              <div className="grid grid-cols-3 gap-2 bg-[#0b0f19] p-1 rounded-xl border border-white/10">
                {[
                  { id: '2:3', label: 'Tarot (2:3)' },
                  { id: '1:1', label: 'Square (1:1)' },
                  { id: '9:16', label: 'Story (9:16)' },
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setAspectRatio(r.id as CardAspectRatio)}
                    className={`py-1.5 text-xs font-medium rounded-lg transition ${
                      aspectRatio === r.id
                        ? 'bg-amber-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-amber-500 via-orange-500 to-purple-600 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Aligning Celestial Stars...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Forge Zodiac Card
                </>
              )}
            </button>
          </form>
        </section>

        {/* Right Output Panel */}
        <section className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex-1 bg-[#0f172a]/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl flex flex-col items-center justify-center relative overflow-hidden min-h-[460px]">
            {loading && (
              <div className="flex flex-col items-center gap-4 text-center z-20">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin" />
                  <Moon className="w-6 h-6 text-amber-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Synthesizing Astral Card Artwork</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Rendering gold filigree borders and planetary constellation nodes...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <Moon className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">Ready to Inscribe</h3>
                <p className="text-xs text-slate-500">
                  Select your astrological sign and card aesthetic to generate a personalized celestial card.
                </p>
              </div>
            )}

            {error && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs text-center max-w-md">
                <p className="font-semibold">Notice</p>
                <p className="mt-1 text-slate-300">{error}</p>
              </div>
            )}

            {!loading && result && (
              <div className="w-full flex flex-col gap-4">
                <div className="relative rounded-xl overflow-hidden border border-white/15 bg-black flex items-center justify-center shadow-2xl">
                  <img
                    src={result.card_url}
                    alt="Zodiac Card"
                    className="w-full max-h-[480px] object-contain"
                  />
                </div>

                {/* Metadata & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0f19] border border-white/10 text-xs">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      {result.inference_time_ms}ms
                    </span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.zodiac_sign}</span>
                    <span>&bull;</span>
                    <span>{result.dimensions.width}x{result.dimensions.height}</span>
                  </div>

                  <a
                    href={result.card_url}
                    download={`${result.zodiac_sign}_zodiac_card.png`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-medium transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Card
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
