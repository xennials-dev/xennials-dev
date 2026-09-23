import React, { useState } from 'react';
import { Star, Search, Copy, Check, ShieldCheck, Sparkles, Clock, Trash2 } from 'lucide-react';
import { SymbolItem } from './types';

const SYMBOL_CATALOG: SymbolItem[] = [
  // Stars & Sparkles
  { char: '★', name: 'Solid Star', category: 'stars' },
  { char: '☆', name: 'Hollow Star', category: 'stars' },
  { char: '✦', name: 'Four Pointed Star', category: 'stars' },
  { char: '✧', name: 'White Sparkle', category: 'stars' },
  { char: '✩', name: 'Outline Star', category: 'stars' },
  { char: '✪', name: 'Circled Star', category: 'stars' },
  { char: '✫', name: 'Open Centre Star', category: 'stars' },
  { char: '✬', name: 'Center Star', category: 'stars' },
  { char: '✭', name: 'Outlined Black Star', category: 'stars' },
  { char: '✮', name: 'Heavy Outlined Star', category: 'stars' },
  { char: '✯', name: 'Pinwheel Star', category: 'stars' },
  { char: '✰', name: 'Shadowed Star', category: 'stars' },
  { char: '✵', name: 'Eight Spoke Asterisk', category: 'stars' },
  { char: '✶', name: 'Sixteen Pointed Star', category: 'stars' },
  { char: '✷', name: 'Eight Pointed Star', category: 'stars' },
  { char: '✹', name: 'Twelve Pointed Star', category: 'stars' },

  // Arrows
  { char: '➔', name: 'Heavy Right Arrow', category: 'arrows' },
  { char: '➜', name: 'Round-Tipped Right Arrow', category: 'arrows' },
  { char: '➤', name: 'Black Rightwards Arrowhead', category: 'arrows' },
  { char: '➥', name: 'Lower Right-Angled Arrow', category: 'arrows' },
  { char: '➳', name: 'White-Feathered Arrow', category: 'arrows' },
  { char: '➵', name: 'Black-Feathered Arrow', category: 'arrows' },
  { char: '➸', name: 'Heavy Feathered Arrow', category: 'arrows' },
  { char: '➲', name: 'Circled White Rightwards Arrow', category: 'arrows' },
  { char: '←', name: 'Left Arrow', category: 'arrows' },
  { char: '→', name: 'Right Arrow', category: 'arrows' },
  { char: '↑', name: 'Up Arrow', category: 'arrows' },
  { char: '↓', name: 'Down Arrow', category: 'arrows' },
  { char: '↔', name: 'Left Right Arrow', category: 'arrows' },
  { char: '↕', name: 'Up Down Arrow', category: 'arrows' },
  { char: '⇐', name: 'Leftwards Double Arrow', category: 'arrows' },
  { char: '⇒', name: 'Rightwards Double Arrow', category: 'arrows' },

  // Hearts & Aesthetic
  { char: '♥', name: 'Black Heart Suit', category: 'hearts' },
  { char: '♡', name: 'White Heart Suit', category: 'hearts' },
  { char: '❥', name: 'Rotated Heart', category: 'hearts' },
  { char: '❣', name: 'Heart Exclamation', category: 'hearts' },
  { char: 'დ', name: 'Georgian Heart', category: 'hearts' },
  { char: 'ღ', name: 'Georgian Love Letter', category: 'hearts' },
  { char: '꧁', name: 'Left Wing Accent', category: 'hearts' },
  { char: '꧂', name: 'Right Wing Accent', category: 'hearts' },
  { char: '༺', name: 'Left Tibetan Bracket', category: 'hearts' },
  { char: '༻', name: 'Right Tibetan Bracket', category: 'hearts' },

  // Geometry
  { char: '▲', name: 'Black Triangle Up', category: 'geometry' },
  { char: '▼', name: 'Black Triangle Down', category: 'geometry' },
  { char: '◀', name: 'Black Triangle Left', category: 'geometry' },
  { char: '▶', name: 'Black Triangle Right', category: 'geometry' },
  { char: '◆', name: 'Black Diamond', category: 'geometry' },
  { char: '◇', name: 'White Diamond', category: 'geometry' },
  { char: '○', name: 'White Circle', category: 'geometry' },
  { char: '●', name: 'Black Circle', category: 'geometry' },
  { char: '■', name: 'Black Square', category: 'geometry' },
  { char: '□', name: 'White Square', category: 'geometry' },
  { char: '◉', name: 'Fisheye', category: 'geometry' },
  { char: '◊', name: 'Lozenge', category: 'geometry' },
  { char: '◈', name: 'White Diamond In Square', category: 'geometry' },

  // Music & Cards
  { char: '♩', name: 'Quarter Note', category: 'music' },
  { char: '♪', name: 'Eighth Note', category: 'music' },
  { char: '♫', name: 'Beamed Eighth Notes', category: 'music' },
  { char: '♬', name: 'Beamed Sixteenth Notes', category: 'music' },
  { char: '♭', name: 'Music Flat Sign', category: 'music' },
  { char: '♯', name: 'Music Sharp Sign', category: 'music' },
  { char: '♠', name: 'Black Spade Suit', category: 'music' },
  { char: '♣', name: 'Black Club Suit', category: 'music' },
  { char: '♦', name: 'Black Diamond Suit', category: 'music' },

  // Chess
  { char: '♚', name: 'Black King', category: 'chess' },
  { char: '♛', name: 'Black Queen', category: 'chess' },
  { char: '♜', name: 'Black Rook', category: 'chess' },
  { char: '♝', name: 'Black Bishop', category: 'chess' },
  { char: '♞', name: 'Black Knight', category: 'chess' },
  { char: '♟', name: 'Black Pawn', category: 'chess' },
  { char: '♔', name: 'White King', category: 'chess' },
  { char: '♕', name: 'White Queen', category: 'chess' },

  // Math & Currency
  { char: '∞', name: 'Infinity', category: 'math' },
  { char: '∑', name: 'Summation', category: 'math' },
  { char: '√', name: 'Square Root', category: 'math' },
  { char: 'π', name: 'Pi', category: 'math' },
  { char: '≈', name: 'Almost Equal To', category: 'math' },
  { char: '≠', name: 'Not Equal To', category: 'math' },
  { char: '≤', name: 'Less-Than or Equal', category: 'math' },
  { char: '≥', name: 'Greater-Than or Equal', category: 'math' },
  { char: '±', name: 'Plus-Minus', category: 'math' },
  { char: '₿', name: 'Bitcoin Sign', category: 'math' },
  { char: '€', name: 'Euro Sign', category: 'math' },
  { char: '£', name: 'Pound Sign', category: 'math' },
  { char: '¥', name: 'Yen Sign', category: 'math' }
];

export default function App() {
  const [search, setSearch] = useState<string>('');
  const [category, setCategory] = useState<string>('all');
  const [copiedChar, setCopiedChar] = useState<string | null>(null);
  const [recents, setRecents] = useState<string[]>(['✦', '★', '➔', '♥', '∞', '⚡']);
  const [composer, setComposer] = useState<string>('');

  const copySymbol = (char: string) => {
    navigator.clipboard.writeText(char);
    setCopiedChar(char);
    setTimeout(() => setCopiedChar(null), 1500);

    setRecents((prev) => [char, ...prev.filter((c) => c !== char)].slice(0, 10));
  };

  const copyComposer = () => {
    if (!composer) return;
    navigator.clipboard.writeText(composer);
    setCopiedChar('composer');
    setTimeout(() => setCopiedChar(null), 1500);
  };

  const filteredSymbols = SYMBOL_CATALOG.filter((s) => {
    const matchesCat = category === 'all' || s.category === category;
    const q = search.toLowerCase();
    const matchesSearch = !q || s.name.toLowerCase().includes(q) || s.char.includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div style={{ minHeight: '100vh', background: 'radial-gradient(circle at top, #111827 0%, #030712 100%)', color: '#f3f4f6', padding: '2rem' }}>
      <header style={{ maxWidth: '1200px', margin: '0 auto 2rem auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1f2937', paddingBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Star style={{ color: '#38bdf8', width: '28px', height: '28px' }} />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.025em', margin: 0, background: 'linear-gradient(to right, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Cool Symbols & Aesthetic Glyphs
            </h1>
          </div>
          <p style={{ margin: '0.25rem 0 0 0', color: '#9ca3af', fontSize: '0.9rem' }}>
            Discover and copy stars, arrows, geometric frames, chess glyphs, and aesthetic text dividers.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#111827', padding: '0.5rem 1rem', borderRadius: '9999px', border: '1px solid #374151', fontSize: '0.8rem', color: '#10b981' }}>
          <ShieldCheck style={{ width: '16px', height: '16px' }} />
          <span>Unicode Glyphs Vault</span>
        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Search & Composer Toolbar */}
        <div style={{ background: '#111827', padding: '1rem 1.5rem', borderRadius: '1rem', border: '1px solid #1f2937', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', width: '18px', height: '18px' }} />
            <input
              type="text"
              placeholder="Search symbols by name (star, arrow, heart, infinity)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 0.75rem 0.75rem 2.5rem',
                borderRadius: '0.5rem',
                background: '#1f2937',
                border: '1px solid #374151',
                color: '#f9fafb',
                fontSize: '0.95rem',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Multi-Symbol Composer Bar */}
          <div style={{ display: 'flex', alignItems: 'center', background: '#090d16', border: '1px solid #374151', borderRadius: '0.5rem', padding: '0.25rem 0.75rem', minWidth: '240px' }}>
            <span style={{ fontSize: '1.25rem', flex: 1, letterSpacing: '3px', minHeight: '32px', display: 'flex', alignItems: 'center' }}>
              {composer || <span style={{ color: '#4b5563', fontSize: '0.8rem', letterSpacing: 'normal' }}>Right-click symbols to compose...</span>}
            </span>
            {composer && (
              <div style={{ display: 'flex', gap: '0.25rem', marginLeft: '0.5rem' }}>
                <button
                  onClick={copyComposer}
                  style={{ background: '#3b82f6', border: 'none', color: '#fff', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  {copiedChar === 'composer' ? <Check style={{ width: '12px', height: '12px' }} /> : <Copy style={{ width: '12px', height: '12px' }} />}
                  Copy
                </button>
                <button
                  onClick={() => setComposer('')}
                  style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px' }}
                >
                  <Trash2 style={{ width: '14px', height: '14px' }} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
          {[
            { id: 'all', label: 'All Symbols' },
            { id: 'stars', label: 'Stars & Sparkles' },
            { id: 'arrows', label: 'Arrows & Pointers' },
            { id: 'hearts', label: 'Hearts & Aesthetics' },
            { id: 'geometry', label: 'Geometry & Shapes' },
            { id: 'chess', label: 'Chess' },
            { id: 'music', label: 'Music & Cards' },
            { id: 'math', label: 'Math & Currency' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                border: category === cat.id ? '1px solid #38bdf8' : '1px solid #374151',
                background: category === cat.id ? '#075985' : '#111827',
                color: category === cat.id ? '#bae6fd' : '#9ca3af',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: 600,
                whiteSpace: 'nowrap'
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Recents Row */}
        {recents.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: '#111827', padding: '0.6rem 1rem', borderRadius: '0.5rem', border: '1px solid #1f2937' }}>
            <Clock style={{ width: '14px', height: '14px', color: '#9ca3af' }} />
            <span style={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 600 }}>Recents:</span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {recents.map((rc, i) => (
                <button
                  key={i}
                  onClick={() => copySymbol(rc)}
                  style={{ background: '#1f2937', border: '1px solid #374151', color: '#f3f4f6', borderRadius: '4px', fontSize: '1.1rem', cursor: 'pointer', padding: '2px 8px' }}
                >
                  {rc}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Symbols Grid */}
        <section style={{ background: '#111827', borderRadius: '1rem', border: '1px solid #1f2937', padding: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', gap: '0.75rem' }}>
            {filteredSymbols.map((item) => (
              <div
                key={item.name}
                onClick={() => copySymbol(item.char)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  setComposer((prev) => prev + item.char);
                }}
                style={{
                  background: copiedChar === item.char ? '#064e3b' : '#1f2937',
                  border: copiedChar === item.char ? '1px solid #10b981' : '1px solid #374151',
                  borderRadius: '0.75rem',
                  padding: '1rem 0.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'transform 0.15s ease'
                }}
                title={`${item.name} (Click: Copy, Right click: Compose)`}
              >
                <span style={{ fontSize: '1.75rem', marginBottom: '0.25rem', color: copiedChar === item.char ? '#a7f3d0' : '#f3f4f6' }}>
                  {item.char}
                </span>
                <span style={{ fontSize: '0.65rem', color: '#9ca3af', textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '70px' }}>
                  {item.name}
                </span>

                {copiedChar === item.char && (
                  <div style={{ position: 'absolute', top: '4px', right: '4px', background: '#10b981', borderRadius: '50%', padding: '2px' }}>
                    <Check style={{ width: '10px', height: '10px', color: '#fff' }} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredSymbols.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
              No symbols found matching "{search}".
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
