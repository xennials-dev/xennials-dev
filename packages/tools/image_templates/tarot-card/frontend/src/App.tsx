import React, { useState } from 'react';
import { Sparkles, Eye, Download, RefreshCw, ShieldCheck, Clock, Compass, Layers, Flame } from 'lucide-react';
import { ArcanaCard, TarotStyle, CardState, TarotCardResponse } from './types';

const CARDS: { id: ArcanaCard; number: string; title: string; meaning: string }[] = [
  { id: 'the_fool', number: '0', title: 'The Fool', meaning: 'Innocence, New Journeys, Spontaneity' },
  { id: 'the_magician', number: 'I', title: 'The Magician', meaning: 'Manifestation, Resourcefulness, Power' },
  { id: 'the_high_priestess', number: 'II', title: 'The High Priestess', meaning: 'Intuition, Mystery, Sacred Knowledge' },
  { id: 'the_empress', number: 'III', title: 'The Empress', meaning: 'Abundance, Fertility, Nurturing' },
  { id: 'the_emperor', number: 'IV', title: 'The Emperor', meaning: 'Authority, Structure, Leadership' },
  { id: 'the_lovers', number: 'VI', title: 'The Lovers', meaning: 'Love, Harmony, Sacred Union' },
  { id: 'the_chariot', number: 'VII', title: 'The Chariot', meaning: 'Determination, Triumph, Willpower' },
  { id: 'strength', number: 'VIII', title: 'Strength', meaning: 'Courage, Compassion, Inner Mastery' },
  { id: 'the_hermit', number: 'IX', title: 'The Hermit', meaning: 'Soul Searching, Introspection, Wisdom' },
  { id: 'wheel_of_fortune', number: 'X', title: 'Wheel of Fortune', meaning: 'Destiny, Karma, Life Cycles' },
  { id: 'death', number: 'XIII', title: 'Death', meaning: 'Transformation, Rebirth, End of Cycle' },
  { id: 'the_tower', number: 'XVI', title: 'The Tower', meaning: 'Sudden Awakening, Breakthrough, Revelation' },
  { id: 'the_star', number: 'XVII', title: 'The Star', meaning: 'Hope, Faith, Celestial Guidance' },
  { id: 'the_moon', number: 'XVIII', title: 'The Moon', meaning: 'Subconscious, Dreams, Intuition' },
  { id: 'the_sun', number: 'XIX', title: 'The Sun', meaning: 'Joy, Success, Radiant Vitality' },
  { id: 'the_world', number: 'XXI', title: 'The World', meaning: 'Completion, Wholeness, Fulfillment' },
  { id: 'custom', number: '?', title: 'Custom Arcana', meaning: 'Describe your own archetype' },
];

const STYLES: { id: TarotStyle; label: string; desc: string; gradient: string }[] = [
  { id: 'golden_dawn', label: 'Golden Dawn Gilded', desc: 'Hermetic illuminated 24k gold foil arches & sigils', gradient: 'from-amber-400 to-yellow-600' },
  { id: 'gothic_occult', label: 'Gothic Dark Occult', desc: 'Obsidian, crimson mist, arcane geometry & skulls', gradient: 'from-red-600 to-neutral-900' },
  { id: 'rider_waite', label: '1909 Rider-Waite Vintage', desc: 'Pamela Colman Smith vintage woodblock linework', gradient: 'from-amber-600 to-stone-500' },
  { id: 'cyberpunk_tarot', label: 'Cyberpunk 2099', desc: 'Holographic neon avatars, circuitry & cyber runes', gradient: 'from-fuchsia-500 to-cyan-400' },
  { id: 'minimalist_sacred', label: 'Minimalist Sacred Gold', desc: 'Delicate gold line art on matte midnight cardstock', gradient: 'from-teal-300 to-indigo-700' },
];

export default function App() {
  const [arcana, setArcana] = useState<ArcanaCard>('the_moon');
  const [customPrompt, setCustomPrompt] = useState('');
  const [tarotStyle, setTarotStyle] = useState<TarotStyle>('golden_dawn');
  const [cardState, setCardState] = useState<CardState>('upright');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TarotCardResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8015/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          arcana_card: arcana,
          custom_prompt: customPrompt,
          tarot_style: tarotStyle,
          card_state: cardState
        })
      });

      if (!response.ok) {
        throw new Error(`Tarot generation failed with HTTP status ${response.status}`);
      }

      const data: TarotCardResponse = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local tarot engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Eye className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-amber-200 to-purple-400 bg-clip-text text-transparent">
              Tarot Card Generator
            </h1>
            <p className="text-xs text-slate-400">Tool #16 &bull; Xennials Local AI Studio</p>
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
            {/* Arcana Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Major Arcana Card
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                {CARDS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setArcana(c.id)}
                    className={`p-2.5 rounded-xl border text-left flex flex-col gap-0.5 transition ${
                      arcana === c.id
                        ? 'border-purple-500 bg-purple-600/20 text-purple-200'
                        : 'border-white/5 bg-[#0b0f19] text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-200">{c.title}</span>
                      <span className="text-[10px] text-amber-400 font-mono">{c.number}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 line-clamp-1">{c.meaning}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom prompt if custom is chosen */}
            {arcana === 'custom' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Custom Card Archetype Description
                </label>
                <textarea
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="e.g. The Quantum Alchemist holding a jar of glowing plasma..."
                  className="w-full h-20 bg-[#0b0f19] border border-white/10 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none transition"
                  required
                />
              </div>
            )}

            {/* Tarot Style Presets */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Tarot Art Tradition
              </label>
              <div className="grid grid-cols-1 gap-2">
                {STYLES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setTarotStyle(s.id)}
                    className={`p-3 rounded-xl border text-left flex items-center gap-3 transition ${
                      tarotStyle === s.id
                        ? 'border-purple-500 bg-purple-500/10 text-white'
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

            {/* Orientation */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Card State
              </label>
              <div className="grid grid-cols-2 gap-2 bg-[#0b0f19] p-1 rounded-xl border border-white/10">
                {(['upright', 'reversed'] as CardState[]).map((state) => (
                  <button
                    key={state}
                    type="button"
                    onClick={() => setCardState(state)}
                    className={`py-1.5 text-xs font-medium rounded-lg capitalize transition ${
                      cardState === state
                        ? 'bg-purple-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {state} {state === 'reversed' ? '(Shadow Meaning)' : '(Direct)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-amber-500 via-purple-600 to-indigo-600 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-purple-600/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Divining Arcana Cards...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate Tarot Card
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
                  <div className="w-16 h-16 rounded-full border-4 border-purple-500/20 border-t-purple-500 animate-spin" />
                  <Eye className="w-6 h-6 text-purple-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Drawing Arcana Latents</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Synthesizing occult sigils, gold borders, and archetypal symbolism...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <Eye className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">Awaiting Divination</h3>
                <p className="text-xs text-slate-500">
                  Select your Arcana card and aesthetic tradition to generate an authentic tarot card.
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
                    alt="Tarot Card"
                    className="w-full max-h-[480px] object-contain"
                  />
                </div>

                {/* Metadata & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0f19] border border-white/10 text-xs">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-purple-400" />
                      {result.inference_time_ms}ms
                    </span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.arcana_card.replace('_', ' ')}</span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.card_state}</span>
                  </div>

                  <a
                    href={result.card_url}
                    download={`${result.arcana_card}_tarot_card.png`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-medium transition"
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
