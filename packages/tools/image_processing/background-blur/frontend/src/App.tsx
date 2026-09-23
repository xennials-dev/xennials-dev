import React, { useState, useRef, useEffect } from 'react';
import { Upload, Aperture, Download, Target, ShieldCheck, Eye, RefreshCw } from 'lucide-react';
import { BokehParams } from './types';

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [blurRadius, setBlurRadius] = useState<number>(18);
  const [focalRadius, setFocalRadius] = useState<number>(35); // in percentage
  const [focalX, setFocalX] = useState<number>(50); // percentage
  const [focalY, setFocalY] = useState<number>(45); // percentage
  const [showGuide, setShowGuide] = useState<boolean>(true);
  const [isOriginal, setIsOriginal] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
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
          imgRef.current = img;
          renderBokeh(img, blurRadius, focalRadius, focalX, focalY);
        };
      };
      reader.readAsDataURL(file);
    }
  };

  const renderBokeh = (
    img: HTMLImageElement,
    blur: number,
    radiusPct: number,
    cxPct: number,
    cyPct: number
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    const width = canvas.width;
    const height = canvas.height;

    // 1. Draw blurred version onto canvas
    ctx.filter = `blur(${blur}px)`;
    ctx.drawImage(img, 0, 0, width, height);

    // 2. Prepare temporary sharp canvas
    const sharpCanvas = document.createElement('canvas');
    sharpCanvas.width = width;
    sharpCanvas.height = height;
    const sCtx = sharpCanvas.getContext('2d');
    if (!sCtx) return;

    sCtx.drawImage(img, 0, 0);

    // 3. Mask sharp subject using radial gradient
    const cx = (width * cxPct) / 100;
    const cy = (height * cyPct) / 100;
    const innerR = Math.max(10, ((Math.min(width, height) * radiusPct) / 100) * 0.7);
    const outerR = Math.max(innerR + 10, (Math.min(width, height) * radiusPct) / 100);

    const grad = sCtx.createRadialGradient(cx, cy, innerR, cx, cy, outerR);
    grad.addColorStop(0, 'rgba(0,0,0,1)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');

    sCtx.globalCompositeOperation = 'destination-in';
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, width, height);

    // 4. Composite sharp masked subject over blurred background
    ctx.filter = 'none';
    ctx.drawImage(sharpCanvas, 0, 0);
  };

  useEffect(() => {
    if (imgRef.current) {
      renderBokeh(imgRef.current, blurRadius, focalRadius, focalX, focalY);
    }
  }, [blurRadius, focalRadius, focalX, focalY]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const pctX = Math.round((x / rect.width) * 100);
    const pctY = Math.round((y / rect.height) * 100);

    setFocalX(pctX);
    setFocalY(pctY);
  };

  const downloadImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `bokeh_portrait_blur.png`;
    link.click();
  };

  return (
    <div style={{ minHeight: '100vh', background: 'radial-gradient(circle at top, #111827 0%, #030712 100%)', color: '#f3f4f6', padding: '2rem' }}>
      <header style={{ maxWidth: '1200px', margin: '0 auto 2rem auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1f2937', paddingBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Aperture style={{ color: '#8b5cf6', width: '28px', height: '28px' }} />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.025em', margin: 0, background: 'linear-gradient(to right, #8b5cf6, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              DSLR Bokeh & Background Blur Studio
            </h1>
          </div>
          <p style={{ margin: '0.25rem 0 0 0', color: '#9ca3af', fontSize: '0.9rem' }}>
            Shallow depth of field simulator with creamy background bokeh while keeping your subject crystal clear.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#111827', padding: '0.5rem 1rem', borderRadius: '9999px', border: '1px solid #374151', fontSize: '0.8rem', color: '#10b981' }}>
          <ShieldCheck style={{ width: '16px', height: '16px' }} />
          <span>Local Depth Shader Engine</span>
        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '320px 1fr', gap: '2rem' }}>
        {/* Controls */}
        <section style={{ background: '#111827', borderRadius: '1rem', border: '1px solid #1f2937', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem' }}>
              PORTRAIT PHOTO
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
              {imageSrc ? 'Replace Image' : 'Select Photo'}
            </button>
          </div>

          <div>
            <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem' }}>
              <span>BOKEH BLUR STRENGTH: {blurRadius}px</span>
            </label>
            <input 
              type="range" 
              min="2" 
              max="40" 
              value={blurRadius} 
              onChange={(e) => setBlurRadius(Number(e.target.value))} 
              style={{ width: '100%', accentColor: '#8b5cf6' }} 
            />
          </div>

          <div>
            <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: '#9ca3af', marginBottom: '0.5rem' }}>
              <span>SUBJECT FOCUS RADIUS: {focalRadius}%</span>
            </label>
            <input 
              type="range" 
              min="10" 
              max="60" 
              value={focalRadius} 
              onChange={(e) => setFocalRadius(Number(e.target.value))} 
              style={{ width: '100%', accentColor: '#ec4899' }} 
            />
          </div>

          <div style={{ background: '#1f2937', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #374151', fontSize: '0.85rem', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Target style={{ width: '18px', height: '18px', color: '#38bdf8' }} />
            <span>Click directly on the image to place the focal point center.</span>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => setIsOriginal(!isOriginal)}
              disabled={!imageSrc}
              style={{
                flex: 1,
                padding: '0.75rem',
                borderRadius: '0.5rem',
                border: '1px solid #374151',
                background: isOriginal ? '#374151' : '#1f2937',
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
              {isOriginal ? 'Show Bokeh' : 'Compare Original'}
            </button>
          </div>

          <button
            onClick={downloadImage}
            disabled={!imageSrc}
            style={{
              padding: '0.85rem',
              borderRadius: '0.5rem',
              border: 'none',
              background: !imageSrc ? '#374151' : 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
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
            Export Bokeh Portrait
          </button>
        </section>

        {/* Viewport */}
        <section style={{ background: '#111827', borderRadius: '1rem', border: '1px solid #1f2937', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {!imageSrc ? (
            <div style={{ minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>
              <Aperture style={{ width: '48px', height: '48px', marginBottom: '1rem', opacity: 0.5 }} />
              <p>Upload a portrait to apply shallow depth of field bokeh blur.</p>
            </div>
          ) : (
            <div style={{ position: 'relative', maxWidth: '100%', overflow: 'hidden', border: '1px solid #374151', borderRadius: '0.75rem', cursor: 'crosshair' }}>
              {isOriginal ? (
                <img src={imageSrc} alt="Original" style={{ maxWidth: '100%', maxHeight: '550px', display: 'block' }} />
              ) : (
                <>
                  <canvas 
                    ref={canvasRef} 
                    onClick={handleCanvasClick} 
                    style={{ maxWidth: '100%', maxHeight: '550px', display: 'block' }} 
                  />
                  {showGuide && (
                    <div
                      style={{
                        position: 'absolute',
                        left: `${focalX}%`,
                        top: `${focalY}%`,
                        width: `${focalRadius * 1.5}%`,
                        height: `${focalRadius * 1.5}%`,
                        transform: 'translate(-50%, -50%)',
                        border: '2px dashed rgba(139, 92, 246, 0.6)',
                        borderRadius: '50%',
                        pointerEvents: 'none'
                      }}
                    >
                      <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: '#8b5cf6'
                      }} />
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
