import React, { useState } from 'react';
import { Search, Copy, Check, Smile, Sparkles, ShieldCheck, Clock, Trash2 } from 'lucide-react';
import { EmojiItem } from './types';

const INITIAL_EMOJIS: EmojiItem[] = [
  // Smileys
  { char: '😀', name: 'Grinning Face', category: 'smileys', keywords: ['happy', 'smile'] },
  { char: '😃', name: 'Smiling Face with Big Eyes', category: 'smileys', keywords: ['happy', 'joy'] },
  { char: '😄', name: 'Grinning Face with Smiling Eyes', category: 'smileys', keywords: ['laugh'] },
  { char: '😁', name: 'Beaming Face', category: 'smileys', keywords: ['grin'] },
  { char: '😆', name: 'Grinning Squinting Face', category: 'smileys', keywords: ['haha'] },
  { char: '😅', name: 'Grinning Face with Sweat', category: 'smileys', keywords: ['nervous', 'whew'] },
  { char: '🤣', name: 'Rolling on the Floor Laughing', category: 'smileys', keywords: ['rofl', 'funny'] },
  { char: '😂', name: 'Face with Tears of Joy', category: 'smileys', keywords: ['lol', 'laugh'] },
  { char: '🙂', name: 'Slightly Smiling Face', category: 'smileys', keywords: ['smile'] },
  { char: '😉', name: 'Winking Face', category: 'smileys', keywords: ['wink'] },
  { char: '😊', name: 'Smiling Face with Smiling Eyes', category: 'smileys', keywords: ['blush'] },
  { char: '😇', name: 'Smiling Face with Halo', category: 'smileys', keywords: ['angel', 'innocent'] },
  { char: '🥰', name: 'Smiling Face with Hearts', category: 'smileys', keywords: ['love', 'crush'] },
  { char: '😍', name: 'Heart Eyes', category: 'smileys', keywords: ['adore'] },
  { char: '🤩', name: 'Star-Struck', category: 'smileys', keywords: ['stars', 'wow'] },
  { char: '😘', name: 'Face Blowing a Kiss', category: 'smileys', keywords: ['kiss'] },
  { char: '😋', name: 'Face Savoring Food', category: 'smileys', keywords: ['delicious', 'yum'] },
  { char: '😛', name: 'Face with Tongue', category: 'smileys', keywords: ['playful'] },
  { char: '😜', name: 'Winking Face with Tongue', category: 'smileys', keywords: ['crazy'] },
  { char: '🤪', name: 'Zany Face', category: 'smileys', keywords: ['wild'] },
  { char: '😎', name: 'Sunglasses', category: 'smileys', keywords: ['cool', 'chill'] },
  { char: '🤓', name: 'Nerd Face', category: 'smileys', keywords: ['smart', 'geek'] },
  { char: '🧐', name: 'Face with Monocle', category: 'smileys', keywords: ['curious', 'inspect'] },
  { char: '🥳', name: 'Partying Face', category: 'smileys', keywords: ['celebrate', 'horn'] },
  { char: '😏', name: 'Smirking Face', category: 'smileys', keywords: ['smirk'] },
  { char: '😒', name: 'Unamused Face', category: 'smileys', keywords: ['bored'] },
  { char: '🙄', name: 'Face with Rolling Eyes', category: 'smileys', keywords: ['eyeroll'] },
  { char: '😬', name: 'Grimacing Face', category: 'smileys', keywords: ['awkward', 'eek'] },
  { char: '😮‍💨', name: 'Face Exhaling', category: 'smileys', keywords: ['sigh', 'relief'] },
  { char: '😤', name: 'Face with Steam From Nose', category: 'smileys', keywords: ['triumph', 'proud'] },
  { char: '🤯', name: 'Exploding Head', category: 'smileys', keywords: ['mindblown'] },
  { char: '😱', name: 'Face Screaming in Fear', category: 'smileys', keywords: ['shock', 'scream'] },
  { char: '🥶', name: 'Cold Face', category: 'smileys', keywords: ['freeze', 'ice'] },
  { char: '🥵', name: 'Hot Face', category: 'smileys', keywords: ['heat', 'sweat'] },

  // Nature
  { char: '🐶', name: 'Dog Face', category: 'nature', keywords: ['puppy', 'pet'] },
  { char: '🐱', name: 'Cat Face', category: 'nature', keywords: ['kitten', 'meow'] },
  { char: '🦊', name: 'Fox', category: 'nature', keywords: ['clever'] },
  { char: '🐻', name: 'Bear', category: 'nature', keywords: ['grizzly'] },
  { char: '🐼', name: 'Panda', category: 'nature', keywords: ['bamboo'] },
  { char: '🦁', name: 'Lion', category: 'nature', keywords: ['king', 'roar'] },
  { char: '🐯', name: 'Tiger Face', category: 'nature', keywords: ['stripes'] },
  { char: '🦄', name: 'Unicorn', category: 'nature', keywords: ['magic', 'fantasy'] },
  { char: '🌸', name: 'Cherry Blossom', category: 'nature', keywords: ['sakura', 'flower'] },
  { char: '🌺', name: 'Hibiscus', category: 'nature', keywords: ['tropical'] },
  { char: '🌻', name: 'Sunflower', category: 'nature', keywords: ['summer', 'yellow'] },
  { char: '🌲', name: 'Evergreen Tree', category: 'nature', keywords: ['forest', 'pine'] },
  { char: '🍀', name: 'Four Leaf Clover', category: 'nature', keywords: ['lucky', 'irish'] },
  { char: '🍁', name: 'Maple Leaf', category: 'nature', keywords: ['autumn', 'fall'] },

  // Food
  { char: '🍕', name: 'Pizza', category: 'food', keywords: ['cheese', 'slice'] },
  { char: '🍔', name: 'Hamburger', category: 'food', keywords: ['burger', 'fastfood'] },
  { char: '🍟', name: 'French Fries', category: 'food', keywords: ['fries', 'potato'] },
  { char: '🍣', name: 'Sushi', category: 'food', keywords: ['japanese', 'fish'] },
  { char: '🌮', name: 'Taco', category: 'food', keywords: ['mexican'] },
  { char: '🍜', name: 'Steaming Bowl', category: 'food', keywords: ['ramen', 'noodles'] },
  { char: '🍩', name: 'Doughnut', category: 'food', keywords: ['donut', 'sweet'] },
  { char: '☕', name: 'Coffee', category: 'food', keywords: ['cafe', 'espresso'] },
  { char: '🧋', name: 'Boba Tea', category: 'food', keywords: ['bubble tea'] },
  { char: '🍺', name: 'Beer Mug', category: 'food', keywords: ['cheers', 'drink'] },

  // Objects & Tech
  { char: '🔥', name: 'Fire', category: 'objects', keywords: ['lit', 'hot', 'trend'] },
  { char: '✨', name: 'Sparkles', category: 'objects', keywords: ['magic', 'shine', 'ai'] },
  { char: '🚀', name: 'Rocket', category: 'objects', keywords: ['launch', 'moon', 'fast'] },
  { char: '💡', name: 'Light Bulb', category: 'objects', keywords: ['idea', 'bright'] },
  { char: '💻', name: 'Laptop', category: 'objects', keywords: ['computer', 'code', 'work'] },
  { char: '📱', name: 'Mobile Phone', category: 'objects', keywords: ['smartphone', 'cell'] },
  { char: '💎', name: 'Gem Stone', category: 'objects', keywords: ['diamond', 'rich'] },
  { char: '👑', name: 'Crown', category: 'objects', keywords: ['king', 'royal'] },
  { char: '🎉', name: 'Party Popper', category: 'objects', keywords: ['celebration', 'tada'] },
  { char: '🎯', name: 'Direct Hit', category: 'objects', keywords: ['target', 'bullseye', 'goal'] },

  // Symbols
  { char: '❤️', name: 'Red Heart', category: 'symbols', keywords: ['love'] },
  { char: '💖', name: 'Sparkling Heart', category: 'symbols', keywords: ['sparkle'] },
  { char: '💯', name: 'Hundred Points', category: 'symbols', keywords: ['100', 'perfect'] },
  { char: '⚡', name: 'High Voltage', category: 'symbols', keywords: ['lightning', 'energy'] },
  { char: '⭐', name: 'Star', category: 'symbols', keywords: ['gold', 'rating'] },
  { char: '✅', name: 'Check Mark Button', category: 'symbols', keywords: ['correct', 'done'] },
  { char: '⚠️', name: 'Warning', category: 'symbols', keywords: ['alert', 'caution'] },
  { char: '🧿', name: 'Nazar Amulet', category: 'symbols', keywords: ['evil eye', 'charm'] },
  { char: '♾️', name: 'Infinity', category: 'symbols', keywords: ['forever', 'loop'] }
];

export default function App() {
  const [search, setSearch] = useState<string>('');
  const [category, setCategory] = useState<string>('all');
  const [copiedChar, setCopiedChar] = useState<string | null>(null);
  const [recents, setRecents] = useState<string[]>(['🔥', '✨', '🚀', '💯', '😀']);
  const [composer, setComposer] = useState<string>('');

  const copyEmoji = (char: string) => {
    navigator.clipboard.writeText(char);
    setCopiedChar(char);
    setTimeout(() => setCopiedChar(null), 1500);

    setRecents((prev) => [char, ...prev.filter((c) => c !== char)].slice(0, 10));
  };

  const addToComposer = (char: string) => {
    setComposer((prev) => prev + char);
  };

  const copyComposer = () => {
    if (!composer) return;
    navigator.clipboard.writeText(composer);
    setCopiedChar('composer');
    setTimeout(() => setCopiedChar(null), 1500);
  };

  const filteredEmojis = INITIAL_EMOJIS.filter((item) => {
    const matchesCat = category === 'all' || item.category === category;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.char.includes(q) ||
      item.keywords.some((kw) => kw.includes(q));
    return matchesCat && matchesSearch;
  });

  return (
    <div style={{ minHeight: '100vh', background: 'radial-gradient(circle at top, #111827 0%, #030712 100%)', color: '#f3f4f6', padding: '2rem' }}>
      <header style={{ maxWidth: '1200px', margin: '0 auto 2rem auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1f2937', paddingBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Smile style={{ color: '#eab308', width: '28px', height: '28px' }} />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.025em', margin: 0, background: 'linear-gradient(to right, #eab308, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Unicode Emoji Directory & 1-Click Copier
            </h1>
          </div>
          <p style={{ margin: '0.25rem 0 0 0', color: '#9ca3af', fontSize: '0.9rem' }}>
            Instant search across Unicode smileys, emojis, and symbols with multi-character composer.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#111827', padding: '0.5rem 1rem', borderRadius: '9999px', border: '1px solid #374151', fontSize: '0.8rem', color: '#10b981' }}>
          <ShieldCheck style={{ width: '16px', height: '16px' }} />
          <span>Zero-Latency Clipboard</span>
        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Search & Composer Toolbar */}
        <div style={{ background: '#111827', padding: '1rem 1.5rem', borderRadius: '1rem', border: '1px solid #1f2937', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', width: '18px', height: '18px' }} />
            <input
              type="text"
              placeholder="Search emojis by name, keyword, or mood..."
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

          {/* Multi-Emoji Composer Bar */}
          <div style={{ display: 'flex', alignItems: 'center', background: '#090d16', border: '1px solid #374151', borderRadius: '0.5rem', padding: '0.25rem 0.75rem', minWidth: '240px' }}>
            <span style={{ fontSize: '1.25rem', flex: 1, letterSpacing: '2px', minHeight: '32px', display: 'flex', alignItems: 'center' }}>
              {composer || <span style={{ color: '#4b5563', fontSize: '0.8rem', letterSpacing: 'normal' }}>Click emojis to compose...</span>}
            </span>
            {composer && (
              <div style={{ display: 'flex', gap: '0.25rem', marginLeft: '0.5rem' }}>
                <button
                  onClick={copyComposer}
                  style={{ background: '#2563eb', border: 'none', color: '#fff', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}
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
            { id: 'all', label: 'All Emojis' },
            { id: 'smileys', label: 'Smileys & Emotion' },
            { id: 'nature', label: 'Animals & Nature' },
            { id: 'food', label: 'Food & Drink' },
            { id: 'objects', label: 'Objects & Tech' },
            { id: 'symbols', label: 'Symbols' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                border: category === cat.id ? '1px solid #eab308' : '1px solid #374151',
                background: category === cat.id ? '#713f12' : '#111827',
                color: category === cat.id ? '#fef08a' : '#9ca3af',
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
                  onClick={() => copyEmoji(rc)}
                  style={{ background: 'none', border: 'none', fontSize: '1.25rem', cursor: 'pointer', padding: '2px 4px' }}
                  title="Copy"
                >
                  {rc}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Emoji Grid */}
        <section style={{ background: '#111827', borderRadius: '1rem', border: '1px solid #1f2937', padding: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(75px, 1fr))', gap: '0.75rem' }}>
            {filteredEmojis.map((item) => (
              <div
                key={item.name}
                onClick={() => copyEmoji(item.char)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  addToComposer(item.char);
                }}
                style={{
                  background: copiedChar === item.char ? '#064e3b' : '#1f2937',
                  border: copiedChar === item.char ? '1px solid #10b981' : '1px solid #374151',
                  borderRadius: '0.75rem',
                  padding: '0.85rem 0.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'transform 0.15s ease'
                }}
                title={`${item.name} (Left click: Copy, Right click: Add to composer)`}
              >
                <span style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>{item.char}</span>
                <span style={{ fontSize: '0.65rem', color: '#9ca3af', textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '65px' }}>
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

          {filteredEmojis.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
              No emojis found matching "{search}".
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
