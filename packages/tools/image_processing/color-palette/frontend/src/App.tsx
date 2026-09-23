import React, { useState, useRef } from 'react';
import { Upload, Palette, Copy, Check, Download, ShieldCheck, Code, Sparkles } from 'lucide-react';
import { ColorSwatch, PaletteResult } from './types';

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [numColors, setNumColors] = useState<number>(6);
  const [swatches, setSwatches] = useState<ColorSwatch[]>([]);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const src = event.target?.result as string;
        setImageSrc(src);
        extractColorsFromImage(src, numColors);
      };
      reader.readAsDataURL(file);
    }
  };

  const extractColorsFromImage = (src: string, count: number) => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const size = 100;
      canvas.width = size;
      canvas.height = size;
      ctx.drawImage(img, 0, 0, size, size);

      const data = ctx.getImageData(0, 0, size, size).data;
      const colorMap: { [key: string]: { count: number; rgb: [number, number, number] } } = {};

      // Quantize colors by grouping into buckets of 16
      const step = 4 * 2; // sample every other pixel
      let totalSampled = 0;

      for (let i = 0; i < data.length; i += step) {
        const r = Math.round(data[i] / 24) * 24;
        const g = Math.round(data[i + 1] / 24) * 24;
        const b = Math.round(data[i + 2] / 24) * 24;
        const key = `${r},${g},${b}`;

        if (!colorMap[key]) {
          colorMap[key] = { count: 0, rgb: [r, g, b] };
        }
        colorMap[key].count++;
        totalSampled++;
      }

      // Sort by frequency
      const sortedKeys = Object.keys(colorMap).sort(
        (a, b) => colorMap[b].count - colorMap[a].count
      );

      const extracted: ColorSwatch[] = sortedKeys.slice(0, count).map((k) => {
        const [r, g, b] = colorMap[k].rgb;
        const hex = `#${Math.min(255, r).toString(16).padStart(2, '0')}${Math.min(255, g).toString(16).padStart(2, '0')}${Math.min(255, b).toString(16).padStart(2, '0')}`.toUpperCase();
        return {
          hex,
          rgb: [r, g, b],
          percentage: Math.round((colorMap[k].count / totalSampled) * 100)
        };
      });

      setSwatches(extracted);
    };
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHex(text);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  const downloadJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(swatches, null, 2));
    const dl = document.createElement('a');
    dl.setAttribute('href', dataStr);
    dl.setAttribute('download', 'color_palette.json');
    dl.click();
  };

  const generateCSSVars = () => {
    return `:root {\n` + swatches.map((s, i) => `  --color-${i + 1}: ${s.hex}; /* ${s.percentage}% */`).join('\n') + `\n}`;
  };

  return (
    <div style={{ minHeight: '100vh', background: 'radial-gradient(circle at top, #111827 0%, #030712 100%)', color: '#f3f4f6', padding: '2rem' }}>
      <header style={{ maxWidth: '1200px', margin: '0 auto 2rem auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1f2937', paddingBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Palette style={{ color: '#f59e0b', width: '28px', height: '28px' }} />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.025em', margin: 0, background: 'linear-gradient(to right, #f59e0b, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Color Palette & Swatch Extractor
            </h1>
          </div>
          <p style={{ margin: '0.25rem 0 0 0', color: '#9ca3af', fontSize: '0.9rem' }}>
            Extract dominant color harmonies, brand hex codes, and CSS design tokens from any image.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#111827', padding: '0.5rem 1rem', borderRadius: '9999px', border: '1px solid #374151', fontSize: '0.8rem', color: '#10b981' }}>
          <ShieldCheck style={{ width: '16px', height: '16px' }} />
          <span>Local Color Quantization Engine</span>
        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '320px 1fr', gap: '2rem' }}>
        {/* Controls */}
        <section style={{ background: '#111827', borderRadius: '1rem', border: '1px solid #1f2937', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem' }}>
              SOURCE IMAGE
            </label>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              accept="image/*" 
              style={{ display: 'none' }} 
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              style={{
                width: '100%',
                padding: '0.85rem',
                borderRadius: '0.5rem',
                border: '1px dashed #4b5563',
                background: '#1f2937',
                color: '#f9fafb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              <Upload style={{ width: '18px', height: '18px' }} />
              {imageSrc ? 'Replace Image' : 'Select Image'}
            </button>
          </div>

          <div>
            <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem' }}>
              <span>NUMBER OF SWATCHES: {numColors}</span>
            </label>
            <input 
              type="range" 
              min="4" 
              max="12" 
              value={numColors} 
              onChange={(e) => {
                const val = Number(e.target.value);
                setNumColors(val);
                if (imageSrc) extractColorsFromImage(imageSrc, val);
              }} 
              style={{ width: '100%', accentColor: '#f59e0b' }} 
            />
          </div>

          {swatches.length > 0 && (
            <>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem' }}>
                  CSS VARIABLES
                </label>
                <textarea
                  readOnly
                  value={generateCSSVars()}
                  rows={5}
                  style={{
                    width: '100%',
                    background: '#090d16',
                    border: '1px solid #374151',
                    borderRadius: '0.5rem',
                    color: '#93c5fd',
                    fontFamily: 'monospace',
                    fontSize: '0.75rem',
                    padding: '0.5rem',
                    boxSizing: 'border-box'
                  }}
                />
                <button
                  onClick={() => copyToClipboard(generateCSSVars())}
                  style={{
                    marginTop: '0.5rem',
                    width: '100%',
                    padding: '0.5rem',
                    borderRadius: '0.35rem',
                    border: '1px solid #374151',
                    background: '#1f2937',
                    color: '#e5e7eb',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <Code style={{ width: '14px', height: '14px' }} />
                  Copy CSS Tokens
                </button>
              </div>

              <button
                onClick={downloadJSON}
                style={{
                  padding: '0.85rem',
                  borderRadius: '0.5rem',
                  border: 'none',
                  background: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)',
                  color: '#fff',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
              >
                <Download style={{ width: '18px', height: '18px' }} />
                Export Palette JSON
              </button>
            </>
          )}
        </section>

        {/* Swatches & Preview Viewport */}
        <section style={{ background: '#111827', borderRadius: '1rem', border: '1px solid #1f2937', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {!imageSrc ? (
            <div style={{ minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>
              <Palette style={{ width: '48px', height: '48px', marginBottom: '1rem', opacity: 0.5 }} />
              <p>Upload an image to extract its dominant color palette.</p>
            </div>
          ) : (
            <>
              {/* Image Preview Container */}
              <div style={{ maxHeight: '280px', overflow: 'hidden', borderRadius: '0.75rem', border: '1px solid #374151', display: 'flex', justifyContent: 'center', background: '#000' }}>
                <img src={imageSrc} alt="Preview" style={{ maxHeight: '280px', maxWidth: '100%', objectFit: 'contain' }} />
              </div>

              {/* Swatch Strip */}
              <div style={{ display: 'flex', height: '40px', borderRadius: '0.5rem', overflow: 'hidden', border: '1px solid #374151' }}>
                {swatches.map((s) => (
                  <div 
                    key={s.hex} 
                    style={{ flex: s.percentage, background: s.hex }} 
                    title={`${s.hex} (${s.percentage}%)`}
                  />
                ))}
              </div>

              {/* Swatch Cards Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '1rem' }}>
                {swatches.map((s) => (
                  <div
                    key={s.hex}
                    onClick={() => copyToClipboard(s.hex)}
                    style={{
                      background: '#1f2937',
                      borderRadius: '0.5rem',
                      overflow: 'hidden',
                      border: '1px solid #374151',
                      cursor: 'pointer',
                      transition: 'transform 0.15s ease'
                    }}
                  >
                    <div style={{ height: '70px', background: s.hex }} />
                    <div style={{ padding: '0.6rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', fontWeight: 700 }}>
                        <span>{s.hex}</span>
                        {copiedHex === s.hex ? (
                          <Check style={{ width: '14px', height: '14px', color: '#10b981' }} />
                        ) : (
                          <Copy style={{ width: '14px', height: '14px', color: '#9ca3af' }} />
                        )}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.2rem' }}>
                        rgb({s.rgb.join(', ')})
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#6b7280', marginTop: '0.1rem' }}>
                        Coverage: {s.percentage}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
