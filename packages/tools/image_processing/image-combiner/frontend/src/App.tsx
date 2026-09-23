import React, { useState, useRef, useEffect } from 'react';
import { Upload, Columns, Rows, Trash2, Download, ShieldCheck, Plus, ArrowLeftRight, Layers } from 'lucide-react';
import { ImageItem, OrientationType } from './types';

export default function App() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [orientation, setOrientation] = useState<OrientationType>('horizontal');
  const [gap, setGap] = useState<number>(12);
  const [margin, setMargin] = useState<number>(12);
  const [bgColor, setBgColor] = useState<string>('#030712');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          const src = event.target?.result as string;
          const img = new Image();
          img.src = src;
          img.onload = () => {
            setImages((prev) => [
              ...prev,
              {
                id: Math.random().toString(36).substring(7),
                src,
                name: file.name,
                naturalWidth: img.naturalWidth,
                naturalHeight: img.naturalHeight
              }
            ]);
          };
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((im) => im.id !== id));
  };

  const renderCombinedCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    images.forEach((item, index) => {
      const img = new Image();
      img.src = item.src;
      img.onload = () => {
        loadedImages[index] = img;
        loadedCount++;
        if (loadedCount === images.length) {
          drawStitch(ctx, canvas, loadedImages);
        }
      };
    });
  };

  const drawStitch = (
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    imgs: HTMLImageElement[]
  ) => {
    if (orientation === 'horizontal') {
      const minH = Math.min(...imgs.map((im) => im.naturalHeight));
      const scaledWidths = imgs.map((im) => (im.naturalWidth * minH) / im.naturalHeight);
      const totalW = scaledWidths.reduce((a, b) => a + b, 0) + (imgs.length - 1) * gap + 2 * margin;
      const totalH = minH + 2 * margin;

      canvas.width = totalW;
      canvas.height = totalH;

      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, totalW, totalH);

      let currX = margin;
      imgs.forEach((im, i) => {
        const w = scaledWidths[i];
        ctx.drawImage(im, currX, margin, w, minH);
        currX += w + gap;
      });
    } else {
      const minW = Math.min(...imgs.map((im) => im.naturalWidth));
      const scaledHeights = imgs.map((im) => (im.naturalHeight * minW) / im.naturalWidth);
      const totalW = minW + 2 * margin;
      const totalH = scaledHeights.reduce((a, b) => a + b, 0) + (imgs.length - 1) * gap + 2 * margin;

      canvas.width = totalW;
      canvas.height = totalH;

      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, totalW, totalH);

      let currY = margin;
      imgs.forEach((im, i) => {
        const h = scaledHeights[i];
        ctx.drawImage(im, margin, currY, minW, h);
        currY += h + gap;
      });
    }
  };

  useEffect(() => {
    renderCombinedCanvas();
  }, [images, orientation, gap, margin, bgColor]);

  const downloadCombined = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `combined_${orientation}.png`;
    link.click();
  };

  return (
    <div style={{ minHeight: '100vh', background: 'radial-gradient(circle at top, #111827 0%, #030712 100%)', color: '#f3f4f6', padding: '2rem' }}>
      <header style={{ maxWidth: '1200px', margin: '0 auto 2rem auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1f2937', paddingBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Layers style={{ color: '#10b981', width: '28px', height: '28px' }} />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.025em', margin: 0, background: 'linear-gradient(to right, #10b981, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Image Combiner & Collage Stitcher
            </h1>
          </div>
          <p style={{ margin: '0.25rem 0 0 0', color: '#9ca3af', fontSize: '0.9rem' }}>
            Merge multiple photos side-by-side or stacked with auto-normalized aspect ratios and custom borders.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#111827', padding: '0.5rem 1rem', borderRadius: '9999px', border: '1px solid #374151', fontSize: '0.8rem', color: '#10b981' }}>
          <ShieldCheck style={{ width: '16px', height: '16px' }} />
          <span>Client-Side Canvas Stitcher</span>
        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '320px 1fr', gap: '2rem' }}>
        {/* Controls */}
        <section style={{ background: '#111827', borderRadius: '1rem', border: '1px solid #1f2937', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem' }}>
              SOURCE IMAGES ({images.length})
            </label>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              accept="image/*" 
              multiple 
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
              <Plus style={{ width: '18px', height: '18px' }} />
              Add Images
            </button>
          </div>

          {images.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '160px', overflowY: 'auto' }}>
              {images.map((im, index) => (
                <div key={im.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#1f2937', padding: '0.4rem 0.6rem', borderRadius: '0.35rem', border: '1px solid #374151' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflow: 'hidden' }}>
                    <img src={im.src} alt={im.name} style={{ width: '28px', height: '28px', objectFit: 'cover', borderRadius: '4px' }} />
                    <span style={{ fontSize: '0.75rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '160px' }}>
                      #{index + 1} {im.name}
                    </span>
                  </div>
                  <button
                    onClick={() => removeImage(im.id)}
                    style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '2px' }}
                  >
                    <Trash2 style={{ width: '14px', height: '14px' }} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem' }}>
              STITCH ORIENTATION
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <button
                onClick={() => setOrientation('horizontal')}
                style={{
                  padding: '0.75rem',
                  borderRadius: '0.5rem',
                  border: orientation === 'horizontal' ? '1px solid #10b981' : '1px solid #374151',
                  background: orientation === 'horizontal' ? '#064e3b' : '#1f2937',
                  color: orientation === 'horizontal' ? '#a7f3d0' : '#9ca3af',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.35rem'
                }}
              >
                <Columns style={{ width: '16px', height: '16px' }} />
                Side-by-Side
              </button>
              <button
                onClick={() => setOrientation('vertical')}
                style={{
                  padding: '0.75rem',
                  borderRadius: '0.5rem',
                  border: orientation === 'vertical' ? '1px solid #06b6d4' : '1px solid #374151',
                  background: orientation === 'vertical' ? '#083344' : '#1f2937',
                  color: orientation === 'vertical' ? '#67e8f9' : '#9ca3af',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.35rem'
                }}
              >
                <Rows style={{ width: '16px', height: '16px' }} />
                Stacked
              </button>
            </div>
          </div>

          <div>
            <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem' }}>
              <span>GUTTER GAP: {gap}px</span>
            </label>
            <input 
              type="range" 
              min="0" 
              max="50" 
              value={gap} 
              onChange={(e) => setGap(Number(e.target.value))} 
              style={{ width: '100%', accentColor: '#10b981' }} 
            />
          </div>

          <div>
            <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem' }}>
              <span>OUTER PADDING: {margin}px</span>
            </label>
            <input 
              type="range" 
              min="0" 
              max="60" 
              value={margin} 
              onChange={(e) => setMargin(Number(e.target.value))} 
              style={{ width: '100%', accentColor: '#06b6d4' }} 
            />
          </div>

          <div>
            <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem' }}>
              <span>BACKGROUND COLOR</span>
              <input 
                type="color" 
                value={bgColor} 
                onChange={(e) => setBgColor(e.target.value)} 
                style={{ width: '28px', height: '28px', border: 'none', background: 'none', cursor: 'pointer' }} 
              />
            </label>
          </div>

          <button
            onClick={downloadCombined}
            disabled={images.length === 0}
            style={{
              padding: '0.85rem',
              borderRadius: '0.5rem',
              border: 'none',
              background: images.length === 0 ? '#374151' : 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
              color: '#fff',
              fontWeight: 700,
              cursor: images.length === 0 ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
          >
            <Download style={{ width: '18px', height: '18px' }} />
            Export Combined Image
          </button>
        </section>

        {/* Viewport */}
        <section style={{ background: '#111827', borderRadius: '1rem', border: '1px solid #1f2937', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {images.length === 0 ? (
            <div style={{ minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>
              <Layers style={{ width: '48px', height: '48px', marginBottom: '1rem', opacity: 0.5 }} />
              <p>Add 2 or more images to combine them side-by-side or stacked.</p>
            </div>
          ) : (
            <div style={{ maxWidth: '100%', maxHeight: '550px', overflow: 'auto', border: '1px solid #374151', borderRadius: '0.75rem', background: '#000', padding: '0.5rem' }}>
              <canvas ref={canvasRef} style={{ maxWidth: '100%', display: 'block' }} />
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
