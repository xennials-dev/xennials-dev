import React, { useState } from 'react';
import { Heart, Search, Copy, Check, ShieldCheck, Sparkles, Wand2, Clock } from 'lucide-react';
import { KaomojiItem } from './types';

const KAOMOJI_DATA: KaomojiItem[] = [
  // Happy & Joy
  { char: '(⁠◕⁠ᴗ⁠◕⁠✿⁠)', category: 'happy', name: 'Flower Joy' },
  { char: '(⁠≧⁠▽⁠≦⁠)', category: 'happy', name: 'Cheering Grin' },
  { char: '(⁠人⁠*⁠´⁠∀⁠｀⁠)⁠｡⁠*ﾟ⁠+', category: 'happy', name: 'Sparkle Blessing' },
  { char: '(⁠◠⁠‿⁠◕⁠)', category: 'happy', name: 'Cute Wink' },
  { char: '(*^▽^*)', category: 'happy', name: 'Big Radiant Smile' },
  { char: '(o^▽^o)', category: 'happy', name: 'Excited Bounce' },
  { char: '(´｡• ω •｡`)', category: 'happy', name: 'Fluffy Grin' },
  { char: 'ヽ(・∀・)ﾉ', category: 'happy', name: 'Hooray Cheers' },

  // Love & Romance
  { char: '(⁠♡⁠ω⁠♡⁠ ⁠)⁠ ⁠~⁠♪', category: 'love', name: 'Whistle Crush' },
  { char: '(⁠ʃ⁠ƪ⁠＾⁠3⁠＾⁠）', category: 'love', name: 'Sweet Kiss' },
  { char: '(⁠っ⁠˘⁠з⁠(⁠˘⁠⌣⁠˘⁠ ⁠)', category: 'love', name: 'Cheek Kiss' },
  { char: '(♥ω♥*)', category: 'love', name: 'Heart Eyes' },
  { char: '(´,,•ω•,,)♡', category: 'love', name: 'Shy Heart Flutter' },
  { char: '(づ￣ ³￣)づ', category: 'love', name: 'Blow Kisses' },
  { char: '(つ≧▽≦)つ', category: 'love', name: 'Warm Hug' },

  // Cute Animals
  { char: '(=^･ω･^=)', category: 'cute', name: 'Kitten Face' },
  { char: 'ฅ^•ﻌ•^ฅ', category: 'cute', name: 'Little Paws' },
  { char: 'ʕ⁠·⁠ᴥ⁠·⁠ʔ', category: 'cute', name: 'Teddy Bear' },
  { char: 'ʕっ•ᴥ•ʔっ', category: 'cute', name: 'Bear Hug' },
  { char: '( =ノωヽ=)', category: 'cute', name: 'Peekaboo Bunny' },
  { char: 'U ´ᴥ` U', category: 'cute', name: 'Puppy Dog' },
  { char: '(・ω・)', category: 'cute', name: 'Curious Hamster' },

  // Shrug & Carefree
  { char: '¯\\_(ツ)_/¯', category: 'shrug', name: 'Classic Shrug' },
  { char: '╮(─▽─)╭', category: 'shrug', name: 'Whatever Sigh' },
  { char: '┐(‘～`;)┌', category: 'shrug', name: 'Puzzled Shrug' },
  { char: 'ヽ(ー_ー )ノ', category: 'shrug', name: 'Indifferent Wave' },

  // Sad & Crying
  { char: '(⁠｡⁠ŏ⁠﹏⁠ŏ⁠)', category: 'sad', name: 'Pouting Sad' },
  { char: '(⁠ ⁠ꈨຶ⁠ ⁠˙̫̮⁠ ⁠ꈨຶ⁠ ⁠)', category: 'sad', name: 'Waterfall Tears' },
  { char: '(´;︵;`)', category: 'sad', name: 'Quiet Weeping' },
  { char: '(っ- ‸ - ς)', category: 'sad', name: 'Sobbing Softly' },
  { char: '(ノ_<。)', category: 'sad', name: 'Tear Wipe' },

  // Anger & Action
  { char: '(⁠ノ⁠｀⁠Д⁠´⁠)⁠ノ⁠彡⁠┻⁠━⁠┻', category: 'anger', name: 'Rage Table Flip' },
  { char: '┬─┬ノ( º _ ºノ)', category: 'anger', name: 'Put Table Back' },
  { char: '(⁠ಠ⁠_⁠ಠ⁠)', category: 'anger', name: 'Look of Disapproval' },
  { char: '(ง •̀_•́)ง', category: 'anger', name: 'Ready to Fight' },
  { char: '凸(｀0´)凸', category: 'anger', name: 'Double Middle Fingers' },

  // Shock & Surprised
  { char: '(⁠・⁠o⁠・⁠)', category: 'shock', name: 'Gasp' },
  { char: '(⁠⑉⁠⊙⁠ȏ⁠⊙⁠⑉⁠)', category: 'shock', name: 'Blushing Shock' },
  { char: '(ﾟДﾟ;)', category: 'shock', name: 'Astonished Stare' },
  { char: '(°o°:) !', category: 'shock', name: 'Sudden Realization' }
];

export default function App() {
  const [search, setSearch] = useState<string>('');
  const [category, setCategory] = useState<string>('all');
  const [copiedChar, setCopiedChar] = useState<string | null>(null);
  const [recents, setRecents] = useState<string[]>(['(⁠◕⁠ᴗ⁠◕⁠✿⁠)', '¯\\_(ツ)_/¯', '(⁠♡⁠ω⁠♡⁠ ⁠)⁠ ⁠~⁠♪', 'ʕ⁠·⁠ᴥ⁠·⁠ʔ']);

  // Custom Kaomoji Builder Pieces
  const [leftArm, setLeftArm] = useState<string>('(');
  const [eye, setEye] = useState<string>('◕');
  const [mouth, setMouth] = useState<string>('ᴗ');
  const [rightArm, setRightArm] = useState<string>(')');

  const customKaomoji = `${leftArm}${eye}${mouth}${eye}${rightArm}`;

  const copyToClipboard = (char: string) => {
    navigator.clipboard.writeText(char);
    setCopiedChar(char);
    setTimeout(() => setCopiedChar(null), 1500);
    setRecents((prev) => [char, ...prev.filter((c) => c !== char)].slice(0, 8));
  };

  const filteredKaomoji = KAOMOJI_DATA.filter((k) => {
    const matchesCat = category === 'all' || k.category === category;
    const q = search.toLowerCase();
    const matchesSearch = !q || k.name.toLowerCase().includes(q) || k.char.includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div style={{ minHeight: '100vh', background: 'radial-gradient(circle at top, #111827 0%, #030712 100%)', color: '#f3f4f6', padding: '2rem' }}>
      <header style={{ maxWidth: '1200px', margin: '0 auto 2rem auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1f2937', paddingBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Heart style={{ color: '#f43f5e', width: '28px', height: '28px' }} />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.025em', margin: 0, background: 'linear-gradient(to right, #f43f5e, #fb7185)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Kawaii Face & Kaomoji Vault
            </h1>
          </div>
          <p style={{ margin: '0.25rem 0 0 0', color: '#9ca3af', fontSize: '0.9rem' }}>
            Authentic Japanese Kaomoji text emoticons with 1-click clipboard copy and custom face generator.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#111827', padding: '0.5rem 1rem', borderRadius: '9999px', border: '1px solid #374151', fontSize: '0.8rem', color: '#10b981' }}>
          <ShieldCheck style={{ width: '16px', height: '16px' }} />
          <span>Unicode Native Studio</span>
        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Custom Kaomoji Builder Card */}
        <div style={{ background: '#111827', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #1f2937', display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Wand2 style={{ width: '18px', height: '18px', color: '#fb7185' }} />
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Custom Kaomoji Maker</h2>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#9ca3af', margin: '0 0 1rem 0' }}>
              Assemble custom faces by tweaking eyes, mouth, and cheek expressions.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block', marginBottom: '0.25rem' }}>Left Frame</label>
                <select value={leftArm} onChange={(e) => setLeftArm(e.target.value)} style={{ width: '100%', padding: '0.5rem', borderRadius: '0.35rem', background: '#1f2937', border: '1px solid #374151', color: '#f3f4f6' }}>
                  {['(', '(⁠', 'ʕ', 'ฅ', 'ヽ(', '¯\\_('].map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block', marginBottom: '0.25rem' }}>Eyes</label>
                <select value={eye} onChange={(e) => setEye(e.target.value)} style={{ width: '100%', padding: '0.5rem', borderRadius: '0.35rem', background: '#1f2937', border: '1px solid #374151', color: '#f3f4f6' }}>
                  {['◕', '≧', '◠', '♥', '°', 'ಠ', '✧', '눈', '˘'].map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block', marginBottom: '0.25rem' }}>Mouth</label>
                <select value={mouth} onChange={(e) => setMouth(e.target.value)} style={{ width: '100%', padding: '0.5rem', borderRadius: '0.35rem', background: '#1f2937', border: '1px solid #374151', color: '#f3f4f6' }}>
                  {['ᴗ', '▽', 'ω', '‿', '∀', '﹏', 'Д', '_'].map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block', marginBottom: '0.25rem' }}>Right Frame</label>
                <select value={rightArm} onChange={(e) => setRightArm(e.target.value)} style={{ width: '100%', padding: '0.5rem', borderRadius: '0.35rem', background: '#1f2937', border: '1px solid #374151', color: '#f3f4f6' }}>
                  {[')', '⁠)', ')✿', 'ʔ', '^ฅ', ')ﾉ', ')/¯'].map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div style={{ background: '#090d16', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid #374151', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '2rem', fontWeight: 700, color: '#fb7185', marginBottom: '0.75rem' }}>
              {customKaomoji}
            </span>
            <button
              onClick={() => copyToClipboard(customKaomoji)}
              style={{
                width: '100%',
                padding: '0.65rem',
                borderRadius: '0.5rem',
                border: 'none',
                background: 'linear-gradient(135deg, #f43f5e 0%, #fb7185 100%)',
                color: '#fff',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontSize: '0.85rem'
              }}
            >
              {copiedChar === customKaomoji ? <Check style={{ width: '16px', height: '16px' }} /> : <Copy style={{ width: '16px', height: '16px' }} />}
              Copy Custom Kaomoji
            </button>
          </div>
        </div>

        {/* Toolbar & Category Filters */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '260px' }}>
            <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', width: '18px', height: '18px' }} />
            <input
              type="text"
              placeholder="Search kaomoji by mood, style, or name..."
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
              { id: 'all', label: 'All Moods' },
              { id: 'happy', label: 'Joy & Happy' },
              { id: 'love', label: 'Love & Kiss' },
              { id: 'cute', label: 'Cute Animals' },
              { id: 'shrug', label: 'Shrug & Meh' },
              { id: 'sad', label: 'Sad & Cry' },
              { id: 'anger', label: 'Anger & Fight' },
              { id: 'shock', label: 'Surprised' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '9999px',
                  border: category === cat.id ? '1px solid #f43f5e' : '1px solid #374151',
                  background: category === cat.id ? '#881337' : '#111827',
                  color: category === cat.id ? '#fecdd3' : '#9ca3af',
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
                  onClick={() => copyToClipboard(rc)}
                  style={{ background: '#1f2937', border: '1px solid #374151', color: '#f3f4f6', borderRadius: '4px', fontSize: '0.9rem', cursor: 'pointer', padding: '4px 8px' }}
                >
                  {rc}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Kaomoji Cards Grid */}
        <section style={{ background: '#111827', borderRadius: '1rem', border: '1px solid #1f2937', padding: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
            {filteredKaomoji.map((k) => (
              <div
                key={k.name}
                onClick={() => copyToClipboard(k.char)}
                style={{
                  background: copiedChar === k.char ? '#064e3b' : '#1f2937',
                  border: copiedChar === k.char ? '1px solid #10b981' : '1px solid #374151',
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
                <span style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', textAlign: 'center', color: copiedChar === k.char ? '#a7f3d0' : '#f9fafb' }}>
                  {k.char}
                </span>
                <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{k.name}</span>

                {copiedChar === k.char && (
                  <div style={{ position: 'absolute', top: '8px', right: '8px', background: '#10b981', borderRadius: '50%', padding: '2px' }}>
                    <Check style={{ width: '12px', height: '12px', color: '#fff' }} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredKaomoji.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
              No kaomoji found matching "{search}".
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
