import React, { useState } from 'react';
import { 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Film, 
  Sun, 
  Camera, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle,
  Wand2
} from 'lucide-react';
import { PixarStyle, LightingPreset, CameraAngle, PixarDisneyResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8018';

export function App() {
  const [prompt, setPrompt] = useState<string>('curious baby red panda wearing a tiny aviator jacket and leather goggles');
  const [style, setStyle] = useState<PixarStyle>('pixar_3d');
  const [lighting, setLighting] = useState<LightingPreset>('studio_rim');
  const [cameraAngle, setCameraAngle] = useState<CameraAngle>('close_up');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<PixarDisneyResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const styles: { id: PixarStyle; label: string; desc: string; icon: string }[] = [
    { id: 'pixar_3d', label: 'Pixar Modern 3D', desc: 'RenderMan subsurface 3D character glow', icon: '🎈' },
    { id: 'disney_renaissance', label: 'Disney Renaissance', desc: '90s expressive classic hand-drawn magic', icon: '🏰' },
    { id: 'cute_creature', label: 'Whimsical Creature', desc: 'Big sparkling glass eyes & fluffy textures', icon: '🦊' },
    { id: 'storybook_princess', label: 'Fairytale Heroic', desc: 'Magical golden particles & enchanted vibe', icon: '👑' },
  ];

  const lightings: { id: LightingPreset; label: string }[] = [
    { id: 'studio_rim', label: 'Studio Rim Light' },
    { id: 'golden_sunset', label: 'Golden Sunset Hour' },
    { id: 'bioluminescent', label: 'Bioluminescent Neon' },
    { id: 'morning_sunshine', label: 'Morning Sunshine' },
  ];

  const cameraAngles: { id: CameraAngle; label: string }[] = [
    { id: 'close_up', label: 'Close-Up Portrait' },
    { id: 'medium_shot', label: 'Medium Waist-Up' },
    { id: 'cinematic_wide', label: 'Cinematic Wide' },
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          style,
          lighting,
          camera_angle: cameraAngle,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with status code ${res.status}`);
      }
      const data: PixarDisneyResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local Pixar Disney AI engine');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!result?.image_url) return;
    const link = document.createElement('a');
    link.href = result.image_url;
    link.download = `pixar-disney-${style}-${Date.now()}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#070915] text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30">
      {/* Top Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Film className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Pixar Disney Art Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-slate-400">Cinematic 3D Animation & Disney Storybook Art Synthesizer</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4" />
            <span>Air-Gapped & Private</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm space-y-6 shadow-xl">
            {/* Prompt Section */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <Wand2 className="w-4 h-4 text-purple-400" />
                  Character or Scene Prompt
                </span>
                <button 
                  onClick={handleCopyPrompt}
                  className="text-xs text-slate-400 hover:text-purple-400 flex items-center gap-1 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </label>
              <textarea 
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe character, friendly monster, cozy kingdom, or magical explorer..."
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl p-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition resize-none"
              />
            </div>

            {/* Animation Style Selector */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-400" />
                <span>Animation Aesthetic</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {styles.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStyle(s.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      style === s.id 
                        ? 'bg-purple-500/10 border-purple-500/60 shadow-md shadow-purple-500/10 text-white' 
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{s.icon}</span>
                      <div>
                        <div className="text-sm font-medium">{s.label}</div>
                        <div className="text-xs text-slate-500">{s.desc}</div>
                      </div>
                    </div>
                    {style === s.id && <div className="w-2 h-2 rounded-full bg-purple-400 shadow-sm shadow-purple-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Lighting Style */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Sun className="w-4 h-4 text-amber-400" />
                <span>Cinematic Lighting</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {lightings.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setLighting(l.id)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border text-center transition ${
                      lighting === l.id
                        ? 'bg-amber-500/15 border-amber-500/60 text-amber-300'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Framing / Camera Angle */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Camera className="w-4 h-4 text-cyan-400" />
                <span>Camera Framing</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {cameraAngles.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCameraAngle(c.id)}
                    className={`py-2 rounded-lg text-xs font-medium border text-center transition ${
                      cameraAngle === c.id
                        ? 'bg-cyan-500/15 border-cyan-500/60 text-cyan-300'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/40'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-purple-500/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Rendering 3D Magic...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Animation Art
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500 animate-pulse" />
                <span className="text-sm font-semibold text-slate-300">Animation Canvas</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/40 text-xs font-semibold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Download Artwork
                </button>
              )}
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm flex items-center gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex-1 flex items-center justify-center min-h-[400px] bg-slate-950/60 rounded-xl border border-slate-800/60 p-6 relative overflow-hidden">
              {loading ? (
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-xl bg-purple-500/20 animate-ping" />
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-white">
                      <Sparkles className="w-8 h-8 animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-slate-400">Synthesizing 3D textures, volumetric light & expressive eyes...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-4 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Generated Pixar artwork"
                    className="max-h-[460px] w-auto rounded-xl shadow-2xl border border-slate-800/80"
                  />
                  <div className="text-center px-4 max-w-md">
                    <p className="text-xs text-slate-400 italic">"{result.prompt}"</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-center mx-auto text-slate-600">
                    <Film className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-300">Awaiting Concept</h3>
                  <p className="text-xs text-slate-500">
                    Input a character or fairytale scene to render Pixar-level lighting and Disney aesthetic without sending data to the cloud.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Metadata */}
            {result && (
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-4">
                <div className="flex items-center gap-4">
                  <span>Engine: <strong className="text-slate-300 font-mono">{result.engine}</strong></span>
                  <span>Render Time: <strong className="text-slate-300 font-mono">{result.inference_time_ms}ms</strong></span>
                  <span>Dimensions: <strong className="text-slate-300 font-mono">{result.dimensions.width}x{result.dimensions.height}</strong></span>
                </div>
                <span className="text-emerald-400">● 100% On-Device</span>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
export default App;
