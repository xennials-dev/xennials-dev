import React, { useState } from 'react';
import { Smile, Search, Copy, Check, ShieldCheck, Sparkles, Clock, Swords } from 'lucide-react';
import { FaceTextItem } from './types';

const FACE_TEXT_LIST: FaceTextItem[] = [
  // Lenny Faces
  { char: '( ͡° ͜ʖ ͡°)', name: 'Classic Lenny', category: 'lenny' },
  { char: '( ͡~ ͜ʖ ͡°)', name: 'Winking Lenny', category: 'lenny' },
  { char: '( ͡ʘ ͜ʖ ͡ʘ)', name: 'Staring Lenny', category: 'lenny' },
  { char: '( ͡° ʖ̯ ͡°)', name: 'Sad Lenny', category: 'lenny' },
  { char: '( ͠° ͟ʖ ͡°)', name: 'Suspicious Lenny', category: 'lenny' },
  { char: 'ᕦ( ͡° ͜ʖ ͡°)ᕤ', name: 'Buff Lenny', category: 'lenny' },
  { char: '( ͡o ͜ʖ ͡o)', name: 'Surprised Lenny', category: 'lenny' },
  { char: '( ಠ ͜ʖ ಠ )', name: 'Creepy Lenny', category: 'lenny' },

  // Dongers & Battle
  { char: 'ヽ༼ຈل͜ຈ༽ﾉ', name: 'Raise Your Dongers', category: 'donger' },
  { char: 'ᕙ(▀̿̿Ĺ̯̿̿▀̿ ̿)ᕗ', name: 'Bouncer Donger', category: 'donger' },
  { char: '(ง ͠° ͟ل͜ ͡°)ง', name: 'Ready to Rumble', category: 'donger' },
  { char: 'ᕦ(ò_óˇ)ᕤ', name: 'Flex Guns', category: 'donger' },
  { char: 'ᕙ(⇀‸↼‶)ᕗ', name: 'Determined Flex', category: 'donger' },
  { char: '୧((#Φ益Φ#))୨', name: 'Demon Rage', category: 'donger' },

  // Finger Guns & Action
  { char: '(☞ﾟヮﾟ)☞', name: 'Right Finger Guns', category: 'action' },
  { char: '☜(ﾟヮﾟ☜)', name: 'Left Finger Guns', category: 'action' },
  { char: '︻デ═一', name: 'Sniper Rifle', category: 'action' },
  { char: '⌐╦╦═─', name: 'Machine Gun', category: 'action' },
  { char: '⚔️ ヽ(｀⌒´)ノ', name: 'Sword Duel', category: 'action' },

  // Bio & Aesthetics
  { char: '⋆ ˚｡⋆୨୧˚', name: 'Coquette Ribbon', category: 'bio' },
  { char: '˚ ༘♡ ⋆｡˚', name: 'Dreamy Hearts', category: 'bio' },
  { char: '✧˖°.', name: 'Fairy Sparkles', category: 'bio' },
  { char: '𓍢ִ໋🌷͙֒', name: 'Tulip Bloom', category: 'bio' },
  { char: 'ദ്ദി(˵ •̀ ᴗ - ˵ ) ✧', name: 'Thumbs Up Wink', category: 'bio' },
  { char: '𓆩♡𓆪', name: 'Angel Wings Heart', category: 'bio' },
  { char: '˗ˏˋ ★ ˎˊ˗', name: 'Radiant Star Flare', category: 'bio' }
];

export default function App() {
  const [search, setSearch] = useState<string>('');
  const [category, setCategory] = useState<string>('all');
  const [copiedChar, setCopiedChar] = useState<string | null>(null);
  const [recents, setRecents] = useState<string[]>(['( ͡° ͜ʖ ͡°)', 'ヽ༼ຈل͜ຈ༽ﾉ', '(☞ﾟヮﾟ)☞', '⋆ ˚｡⋆୨୧˚']);

  const copyFace = (char: string) => {
    navigator.clipboard.writeText(char);
    setCopiedChar(char);
    setTimeout(() => setCopiedChar(null), 1500);

    setRecents((prev) => [char, ...prev.filter((c) => c !== char)].slice(0, 8));
  };

  const filteredFaces = FACE_TEXT_LIST.filter((f) => {
    const matchesCat = category === 'all' || f.category === category;
    const q = search.toLowerCase();
    const matchesSearch = !q || f.name.toLowerCase().includes(q) || f.char.includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div style={{ minHeight: '100vh', background: 'radial-gradient(circle at top, #111827 0%, #030712 100%)', color: '#f3f4f6', padding: '2rem' }}>
      <header style={{ maxWidth: '1200px', margin: '0 auto 2rem auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1f2937', paddingBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Smile style={{ color: '#06b6d4', width: '28px', height: '28px' }} />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.025em', margin: 0, background: 'linear-gradient(to right, #06b6d4, #6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Face Text & Lenny / Bio Studio
            </h1>
          </div>
          <p style={{ margin: '0.25rem 0 0 0', color: '#9ca3af', fontSize: '0.9rem' }}>
            Copy Lenny faces, Dongers, ASCII finger guns, and aesthetic bio typography with 1 click.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#111827', padding: '0.5rem 1rem', borderRadius: '9999px', border: '1px solid #374151', fontSize: '0.8rem', color: '#10b981' }}>
          <ShieldCheck style={{ width: '16px', height: '16px' }} />
          <span>Unicode & ASCII Safe</span>
        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Search & Toolbar */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '260px' }}>
            <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', width: '18px', height: '18px' }} />
            <input
              type="text"
              placeholder="Search face text by name (lenny, donger, flex, guns, bio)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 0.75rem 0.75rem 2.5rem',
                borderRadius: '0.5rem',
                background: '#111827',
                border: '1px solid #1f2937',
                color: '#f9fafb',
                fontSize: '0.9rem',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
            {[
              { id: 'all', label: 'All Faces' },
              { id: 'lenny', label: 'Lenny Faces' },
              { id: 'donger', label: 'Dongers & Flex' },
              { id: 'action', label: 'Guns & Action' },
              { id: 'bio', label: 'Bio & Aesthetic' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '9999px',
                  border: category === cat.id ? '1px solid #06b6d4' : '1px solid #374151',
                  background: category === cat.id ? '#083344' : '#111827',
                  color: category === cat.id ? '#67e8f9' : '#9ca3af',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  whiteSpace: 'nowrap'
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Recents Row */}
        {recents.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: '#111827', padding: '0.6rem 1rem', borderRadius: '0.5rem', border: '1px solid #1f2937' }}>
            <Clock style={{ width: '14px', height: '14px', color: '#9ca3af' }} />
            <span style={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 600 }}>Recents:</span>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {recents.map((rc, i) => (
                <button
                  key={i}
                  onClick={() => copyFace(rc)}
                  style={{ background: '#1f2937', border: '1px solid #374151', color: '#f3f4f6', borderRadius: '4px', fontSize: '0.9rem', cursor: 'pointer', padding: '4px 8px' }}
                >
                  {rc}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Face Text Cards Grid */}
        <section style={{ background: '#111827', borderRadius: '1rem', border: '1px solid #1f2937', padding: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            {filteredFaces.map((f) => (
              <div
                key={f.name}
                onClick={() => copyFace(f.char)}
                style={{
                  background: copiedChar === f.char ? '#064e3b' : '#1f2937',
                  border: copiedChar === f.char ? '1px solid #10b981' : '1px solid #374151',
                  borderRadius: '0.75rem',
                  padding: '1.25rem 1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'transform 0.15s ease'
                }}
              >
                <span style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', textAlign: 'center', color: copiedChar === f.char ? '#a7f3d0' : '#f9fafb' }}>
                  {f.char}
                </span>
                <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{f.name}</span>

                {copiedChar === f.char && (
                  <div style={{ position: 'absolute', top: '8px', right: '8px', background: '#10b981', borderRadius: '50%', padding: '2px' }}>
                    <Check style={{ width: '12px', height: '12px', color: '#fff' }} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredFaces.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
              No text faces found matching "{search}".
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
