import React, { useState, useRef } from 'react';
import { Upload, Grid, Download, RefreshCw, Scissors, ShieldCheck, Layers, Package } from 'lucide-react';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { SplitTile } from './types';

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [rows, setRows] = useState<number>(3);
  const [cols, setCols] = useState<number>(3);
  const [tiles, setTiles] = useState<SplitTile[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageSrc(event.target?.result as string);
        setTiles([]);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSplit = () => {
    if (!imageSrc) return;
    setLoading(true);

    const img = new Image();
    img.src = imageSrc;
    img.onload = () => {
      const width = img.naturalWidth;
      const height = img.naturalHeight;
      const tileW = width / cols;
      const tileH = height / rows;

      const generatedTiles: SplitTile[] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const canvas = document.createElement('canvas');
          canvas.width = tileW;
          canvas.height = tileH;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, c * tileW, r * tileH, tileW, tileH, 0, 0, tileW, tileH);
            generatedTiles.push({
              row: r,
              col: c,
              index: r * cols + c,
              width: tileW,
              height: tileH,
              data: canvas.toDataURL('image/png')
            });
          }
        }
      }

      setTiles(generatedTiles);
      setLoading(false);
    };
  };

  const downloadSingleTile = (tile: SplitTile) => {
    const link = document.createElement('a');
    link.href = tile.data;
    link.download = `tile_row${tile.row + 1}_col${tile.col + 1}.png`;
    link.click();
  };

  const downloadAllZip = async () => {
    if (tiles.length === 0) return;
    const zip = new JSZip();
    tiles.forEach((t) => {
      const base64Data = t.data.replace(/^data:image\/png;base64,/, '');
      zip.file(`tile_${t.row + 1}_${t.col + 1}.png`, base64Data, { base64: true });
    });

    const content = await zip.generateAsync({ type: 'blob' });
    saveAs(content, `image_grid_${rows}x${cols}.zip`);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'radial-gradient(circle at top, #111827 0%, #030712 100%)', color: '#f3f4f6', padding: '2rem' }}>
      <header style={{ maxWidth: '1200px', margin: '0 auto 2rem auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1f2937', paddingBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Scissors style={{ color: '#ec4899', width: '28px', height: '28px' }} />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.025em', margin: 0, background: 'linear-gradient(to right, #ec4899, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Image Splitter Grid Engine
            </h1>
          </div>
          <p style={{ margin: '0.25rem 0 0 0', color: '#9ca3af', fontSize: '0.9rem' }}>
            Precision grid slicing into N×M tile fragments with 1-click batch ZIP export.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#111827', padding: '0.5rem 1rem', borderRadius: '9999px', border: '1px solid #374151', fontSize: '0.8rem', color: '#10b981' }}>
          <ShieldCheck style={{ width: '16px', height: '16px' }} />
          <span>Local Canvas & Privacy Secure</span>
        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '320px 1fr', gap: '2rem' }}>
        {/* Controls Sidebar */}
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
              <span>ROWS: {rows}</span>
            </label>
            <input 
              type="range" 
              min="1" 
              max="8" 
              value={rows} 
              onChange={(e) => setRows(Number(e.target.value))} 
              style={{ width: '100%', accentColor: '#ec4899' }} 
            />
          </div>

          <div>
            <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem' }}>
              <span>COLUMNS: {cols}</span>
            </label>
            <input 
              type="range" 
              min="1" 
              max="8" 
              value={cols} 
              onChange={(e) => setCols(Number(e.target.value))} 
              style={{ width: '100%', accentColor: '#8b5cf6' }} 
            />
          </div>

          <div style={{ background: '#1f2937', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #374151', fontSize: '0.85rem', color: '#d1d5db' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
              <span>Grid Layout:</span>
              <strong style={{ color: '#ec4899' }}>{rows} × {cols}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Total Tiles:</span>
              <strong style={{ color: '#8b5cf6' }}>{rows * cols} tiles</strong>
            </div>
          </div>

          <button
            onClick={handleSplit}
            disabled={!imageSrc || loading}
            style={{
              padding: '0.85rem',
              borderRadius: '0.5rem',
              border: 'none',
              background: !imageSrc || loading ? '#374151' : 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
              color: '#fff',
              fontWeight: 700,
              cursor: !imageSrc || loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
          >
            {loading ? <RefreshCw className="animate-spin" /> : <Grid style={{ width: '18px', height: '18px' }} />}
            Slice Grid Now
          </button>

          {tiles.length > 0 && (
            <button
              onClick={downloadAllZip}
              style={{
                padding: '0.85rem',
                borderRadius: '0.5rem',
                border: '1px solid #10b981',
                background: '#064e3b',
                color: '#a7f3d0',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <Package style={{ width: '18px', height: '18px' }} />
              Download All as ZIP
            </button>
          )}
        </section>

        {/* Viewport & Tiles Display */}
        <section style={{ background: '#111827', borderRadius: '1rem', border: '1px solid #1f2937', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Layers style={{ width: '20px', height: '20px', color: '#8b5cf6' }} />
              {tiles.length > 0 ? `Generated Slices (${tiles.length} tiles)` : 'Grid Preview'}
            </h2>
          </div>

          {!imageSrc ? (
            <div style={{ flex: 1, minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px dashed #374151', borderRadius: '0.75rem', color: '#6b7280' }}>
              <Scissors style={{ width: '48px', height: '48px', marginBottom: '1rem', opacity: 0.5 }} />
              <p>Upload an image to configure and slice into a grid.</p>
            </div>
          ) : tiles.length === 0 ? (
            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '0.75rem', border: '1px solid #374151', display: 'flex', justifyContent: 'center', background: '#000' }}>
              <img src={imageSrc} alt="Preview" style={{ maxWidth: '100%', maxHeight: '500px', objectFit: 'contain' }} />
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: 'grid',
                gridTemplateRows: `repeat(${rows}, 1fr)`,
                gridTemplateColumns: `repeat(${cols}, 1fr)`,
                pointerEvents: 'none'
              }}>
                {Array.from({ length: rows * cols }).map((_, i) => (
                  <div key={i} style={{ border: '1px dashed rgba(236, 72, 153, 0.7)' }} />
                ))}
              </div>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${cols}, 1fr)`,
              gap: '0.5rem',
              background: '#090d16',
              padding: '1rem',
              borderRadius: '0.75rem',
              border: '1px solid #1f2937'
            }}>
              {tiles.map((t) => (
                <div key={t.index} style={{ position: 'relative', border: '1px solid #374151', borderRadius: '0.35rem', overflow: 'hidden', background: '#000' }}>
                  <img src={t.data} alt={`Tile ${t.row}-${t.col}`} style={{ width: '100%', display: 'block' }} />
                  <div style={{ position: 'absolute', bottom: '4px', right: '4px' }}>
                    <button
                      onClick={() => downloadSingleTile(t)}
                      style={{
                        background: 'rgba(17, 24, 39, 0.85)',
                        border: '1px solid #4b5563',
                        color: '#f9fafb',
                        padding: '4px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                      title="Download Tile"
                    >
                      <Download style={{ width: '14px', height: '14px' }} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
