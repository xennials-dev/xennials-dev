import React, { useState } from 'react';
import { CloudRain, Sun, Moon, Wind, Download, RefreshCw, ShieldCheck, Clock, Compass, Waves } from 'lucide-react';
import { ScenePreset, ColorMood, AspectRatio, RelaxingImageResponse } from './types';

const SCENES: { id: ScenePreset; label: string; desc: string; icon: any; gradient: string }[] = [
  { id: 'rainy_cabin', label: 'Rainy Forest Cabin', desc: 'Raindrops on window, misty pine trees & warm fire glow', icon: CloudRain, gradient: 'from-slate-600 to-indigo-800' },
  { id: 'zen_garden', label: 'Kyoto Zen Garden', desc: 'Raked sand ripples, moss stones & bamboo water drop', icon: Wind, gradient: 'from-emerald-600 to-teal-800' },
  { id: 'lofi_room', label: 'Lofi Sunset Bedroom', desc: 'Golden twilight, thriving plants & vinyl turntable', icon: Sun, gradient: 'from-amber-500 to-rose-600' },
  { id: 'mountain_lake', label: 'Alpine Mountain Lake', desc: 'Glass-smooth lake reflection & morning lavender mist', icon: Compass, gradient: 'from-sky-600 to-indigo-700' },
  { id: 'ocean_lagoon', label: 'Calm Coral Lagoon', desc: 'Transparent turquoise water & gentle rippling caustics', icon: Waves, gradient: 'from-teal-400 to-cyan-600' },
  { id: 'custom', label: 'Custom Sanctuary', desc: 'Describe your personal peaceful retreat', icon: Moon, gradient: 'from-purple-600 to-blue-700' },
];

const MOODS: { id: ColorMood; label: string; desc: string }[] = [
  { id: 'warm_golden', label: 'Warm Golden Hour', desc: '2700k soothing amber diffusion' },
  { id: 'twilight_blue', label: 'Twilight Indigo', desc: 'Calm navy & peaceful evening tones' },
  { id: 'soft_pastel', label: 'Soft Pastel Glow', desc: 'Dreamy peach, lavender & blush' },
  { id: 'misty_green', label: 'Misty Forest Green', desc: 'Fresh eucalyptus & morning dew' },
];

export default function App() {
  const [scene, setScene] = useState<ScenePreset>('rainy_cabin');
  const [customScene, setCustomScene] = useState('');
  const [colorMood, setColorMood] = useState<ColorMood>('warm_golden');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RelaxingImageResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8016/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scene_preset: scene,
          custom_scene: customScene,
          color_mood: colorMood,
          aspect_ratio: aspectRatio
        })
      });

      if (!response.ok) {
        throw new Error(`Generation failed with HTTP status ${response.status}`);
      }

      const data: RelaxingImageResponse = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local visual engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
            <Wind className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-teal-200 to-indigo-400 bg-clip-text text-transparent">
              Relaxing Visuals & Wallpaper Generator
            </h1>
            <p className="text-xs text-slate-400">Tool #17 &bull; Xennials Local AI Studio</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            100% Local Air-Gapped (Private)
          </span>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form Panel */}
        <section className="lg:col-span-5 flex flex-col gap-6 bg-[#0f172a]/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
          <form onSubmit={handleGenerate} className="flex flex-col gap-5">
            {/* Ambient Scene Presets */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Soothing Ambient Environment
              </label>
              <div className="grid grid-cols-1 gap-2">
                {SCENES.map((s) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setScene(s.id)}
                      className={`p-3 rounded-xl border text-left flex items-center gap-3 transition ${
                        scene === s.id
                          ? 'border-teal-500 bg-teal-500/15 text-white'
                          : 'border-white/5 bg-[#0b0f19] text-slate-400 hover:border-white/20'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${s.gradient} flex items-center justify-center text-white flex-shrink-0 shadow-sm`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-semibold text-slate-200 block">{s.label}</span>
                        <p className="text-[11px] text-slate-400 truncate">{s.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom scene prompt */}
            {scene === 'custom' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Describe Your Sanctuary
                </label>
                <textarea
                  value={customScene}
                  onChange={(e) => setCustomScene(e.target.value)}
                  placeholder="e.g. Floating in warm twilight waters surrounded by glowing fireflies..."
                  className="w-full h-20 bg-[#0b0f19] border border-white/10 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 resize-none transition"
                  required
                />
              </div>
            )}

            {/* Color Mood */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Therapeutic Color Calibration
              </label>
              <div className="grid grid-cols-2 gap-2">
                {MOODS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setColorMood(m.id)}
                    className={`p-2.5 rounded-xl border text-left flex flex-col gap-0.5 transition ${
                      colorMood === m.id
                        ? 'border-teal-500 bg-teal-600/20 text-teal-200'
                        : 'border-white/5 bg-[#0b0f19] text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <span className="text-xs font-semibold">{m.label}</span>
                    <span className="text-[10px] text-slate-500 line-clamp-1">{m.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Display Format
              </label>
              <div className="grid grid-cols-3 gap-2 bg-[#0b0f19] p-1 rounded-xl border border-white/10">
                {[
                  { id: '16:9', label: 'Desktop 16:9' },
                  { id: '9:16', label: 'Mobile 9:16' },
                  { id: '1:1', label: 'Square 1:1' },
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setAspectRatio(r.id as AspectRatio)}
                    className={`py-1.5 text-xs font-medium rounded-lg transition ${
                      aspectRatio === r.id
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-teal-500 via-emerald-600 to-indigo-600 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-teal-500/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Cultivating Serenity...
                </>
              ) : (
                <>
                  <Wind className="w-4 h-4" />
                  Generate Calming Scene
                </>
              )}
            </button>
          </form>
        </section>

        {/* Right Output Panel */}
        <section className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex-1 bg-[#0f172a]/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl flex flex-col items-center justify-center relative overflow-hidden min-h-[460px]">
            {loading && (
              <div className="flex flex-col items-center gap-4 text-center z-20">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-teal-500/20 border-t-teal-500 animate-spin" />
                  <Wind className="w-6 h-6 text-teal-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Synthesizing Soothing Atmosphere</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Rendering volumetric soft lighting and calming nature optics...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <Wind className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">Quiet Mind Canvas</h3>
                <p className="text-xs text-slate-500">
                  Select a peaceful ambient scene and lighting mood to create your visual retreat.
                </p>
              </div>
            )}

            {error && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs text-center max-w-md">
                <p className="font-semibold">Notice</p>
                <p className="mt-1 text-slate-300">{error}</p>
              </div>
            )}

            {!loading && result && (
              <div className="w-full flex flex-col gap-4">
                <div className="relative rounded-xl overflow-hidden border border-white/15 bg-black flex items-center justify-center shadow-2xl">
                  <img
                    src={result.image_url}
                    alt="Relaxing Scene"
                    className="w-full max-h-[480px] object-contain"
                  />
                </div>

                {/* Metadata & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0f19] border border-white/10 text-xs">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-teal-400" />
                      {result.inference_time_ms}ms
                    </span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.scene_preset.replace('_', ' ')}</span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.color_mood.replace('_', ' ')}</span>
                  </div>

                  <a
                    href={result.image_url}
                    download="soothing_wallpaper.png"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-medium transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Wallpaper
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
