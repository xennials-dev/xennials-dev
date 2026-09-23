import React, { useState, useRef, useEffect } from 'react';
import { Upload, Sparkles, Download, ShieldCheck, PenTool, Contrast, Eye } from 'lucide-react';
import { OutlineParams } from './types';

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [mode, setMode] = useState<'sketch' | 'neon'>('sketch');
  const [threshold, setThreshold] = useState<number>(35);
  const [thickness, setThickness] = useState<number>(1);
  const [showOriginal, setShowOriginal] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const originalImgRef = useRef<HTMLImageElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const src = event.target?.result as string;
        setImageSrc(src);
        const img = new Image();
        img.src = src;
        img.onload = () => {
          originalImgRef.current = img;
          renderOutline(img, mode, threshold, thickness);
        };
      };
      reader.readAsDataURL(file);
    }
  };

  const renderOutline = (img: HTMLImageElement, currentMode: 'sketch' | 'neon', thresh: number, thick: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    // Draw original image into canvas
    ctx.drawImage(img, 0, 0);

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;
    const width = canvas.width;
    const height = canvas.height;

    // Convert to grayscale buffer
    const gray = new Uint8Array(width * height);
    for (let i = 0; i < data.length; i += 4) {
      gray[i / 4] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    }

    // Sobel operator kernels
    const output = ctx.createImageData(width, height);
    const outData = output.data;

    const step = thick;

    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const idx = y * width + x;
        
        // Sobel horizontal
        const gx =
          -1 * gray[idx - width - 1] + 1 * gray[idx - width + 1] +
          -2 * gray[idx - 1]         + 2 * gray[idx + 1] +
          -1 * gray[idx + width - 1] + 1 * gray[idx + width + 1];

        // Sobel vertical
        const gy =
          -1 * gray[idx - width - 1] - 2 * gray[idx - width] - 1 * gray[idx - width + 1] +
           1 * gray[idx + width - 1] + 2 * gray[idx + width] + 1 * gray[idx + width + 1];

        const magnitude = Math.sqrt(gx * gx + gy * gy);
        const isEdge = magnitude > thresh;

        const outIdx = idx * 4;

        if (currentMode === 'sketch') {
          // Dark lines on white paper
          const val = isEdge ? 0 : 255;
          outData[outIdx] = val;
          outData[outIdx + 1] = val;
          outData[outIdx + 2] = val;
          outData[outIdx + 3] = 255;
        } else {
          // Neon glowing lines on dark canvas
          const val = isEdge ? 255 : 0;
          outData[outIdx] = isEdge ? 236 : 10;     // pink / magenta glow
          outData[outIdx + 1] = isEdge ? 72 : 12;
          outData[outIdx + 2] = isEdge ? 153 : 20;
          outData[outIdx + 3] = 255;
        }
      }
    }

    ctx.putImageData(output, 0, 0);
  };

  useEffect(() => {
    if (originalImgRef.current) {
      renderOutline(originalImgRef.current, mode, threshold, thickness);
    }
  }, [mode, threshold, thickness]);

  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `outline_${mode}.png`;
    link.click();
  };

  return (
    <div style={{ minHeight: '100vh', background: 'radial-gradient(circle at top, #111827 0%, #030712 100%)', color: '#f3f4f6', padding: '2rem' }}>
      <header style={{ maxWidth: '1200px', margin: '0 auto 2rem auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1f2937', paddingBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <PenTool style={{ color: '#06b6d4', width: '28px', height: '28px' }} />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.025em', margin: 0, background: 'linear-gradient(to right, #06b6d4, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Image Outline & Edge Studio
            </h1>
          </div>
          <p style={{ margin: '0.25rem 0 0 0', color: '#9ca3af', fontSize: '0.9rem' }}>
            Transform photos into high-contrast line art, architectural sketches, or cybernetic edge silhouettes.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#111827', padding: '0.5rem 1rem', borderRadius: '9999px', border: '1px solid #374151', fontSize: '0.8rem', color: '#10b981' }}>
          <ShieldCheck style={{ width: '16px', height: '16px' }} />
          <span>Local Convolution Engine</span>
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
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem' }}>
              RENDER MODE
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <button
                onClick={() => setMode('sketch')}
                style={{
                  padding: '0.75rem',
                  borderRadius: '0.5rem',
                  border: mode === 'sketch' ? '1px solid #06b6d4' : '1px solid #374151',
                  background: mode === 'sketch' ? '#083344' : '#1f2937',
                  color: mode === 'sketch' ? '#67e8f9' : '#9ca3af',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.85rem'
                }}
              >
                Sketch (Ink)
              </button>
              <button
                onClick={() => setMode('neon')}
                style={{
                  padding: '0.75rem',
                  borderRadius: '0.5rem',
                  border: mode === 'neon' ? '1px solid #ec4899' : '1px solid #374151',
                  background: mode === 'neon' ? '#500724' : '#1f2937',
                  color: mode === 'neon' ? '#f472b6' : '#9ca3af',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.85rem'
                }}
              >
                Neon Edge
              </button>
            </div>
          </div>

          <div>
            <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem' }}>
              <span>EDGE THRESHOLD: {threshold}</span>
            </label>
            <input 
              type="range" 
              min="10" 
              max="150" 
              value={threshold} 
              onChange={(e) => setThreshold(Number(e.target.value))} 
              style={{ width: '100%', accentColor: '#06b6d4' }} 
            />
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => setShowOriginal(!showOriginal)}
              disabled={!imageSrc}
              style={{
                flex: 1,
                padding: '0.75rem',
                borderRadius: '0.5rem',
                border: '1px solid #374151',
                background: showOriginal ? '#374151' : '#1f2937',
                color: '#f9fafb',
                cursor: !imageSrc ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontSize: '0.85rem'
              }}
            >
              <Eye style={{ width: '16px', height: '16px' }} />
              {showOriginal ? 'Hide Original' : 'Peek Original'}
            </button>
          </div>

          <button
            onClick={downloadCanvas}
            disabled={!imageSrc}
            style={{
              padding: '0.85rem',
              borderRadius: '0.5rem',
              border: 'none',
              background: !imageSrc ? '#374151' : 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
              color: '#fff',
              fontWeight: 700,
              cursor: !imageSrc ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
          >
            <Download style={{ width: '18px', height: '18px' }} />
            Export Outline PNG
          </button>
        </section>

        {/* Viewport */}
        <section style={{ background: '#111827', borderRadius: '1rem', border: '1px solid #1f2937', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {!imageSrc ? (
            <div style={{ minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>
              <PenTool style={{ width: '48px', height: '48px', marginBottom: '1rem', opacity: 0.5 }} />
              <p>Upload a photo to generate instant edge outlines.</p>
            </div>
          ) : (
            <div style={{ position: 'relative', maxWidth: '100%', overflow: 'auto', border: '1px solid #374151', borderRadius: '0.75rem' }}>
              {showOriginal ? (
                <img src={imageSrc} alt="Original" style={{ maxWidth: '100%', maxHeight: '550px', display: 'block' }} />
              ) : (
                <canvas ref={canvasRef} style={{ maxWidth: '100%', maxHeight: '550px', display: 'block' }} />
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
