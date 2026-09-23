import React, { useState } from 'react';
import { Play, Video, Sparkles, Sliders, Download, RefreshCw, Film, ShieldCheck, Clock, Eye } from 'lucide-react';
import { AspectRatio, CameraMotion, FPS, VideoGenerationResponse } from './types';

const CAMERA_OPTIONS: { id: CameraMotion; label: string; desc: string }[] = [
  { id: 'zoom_in', label: 'Zoom In', desc: 'Slow forward dolly' },
  { id: 'zoom_out', label: 'Zoom Out', desc: 'Sweeping reveal' },
  { id: 'pan_left', label: 'Pan Left', desc: 'Horizontal tracking' },
  { id: 'pan_right', label: 'Pan Right', desc: 'Rightward glide' },
  { id: 'orbit', label: 'Orbit 360', desc: 'Parallax circular rotation' },
  { id: 'static', label: 'Static Tripod', desc: 'Locked-off subtle motion' },
];

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('jittery, distorted, morphing, blurry');
  const [duration, setDuration] = useState(3);
  const [fps, setFps] = useState<FPS>(24);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [cameraMotion, setCameraMotion] = useState<CameraMotion>('zoom_in');
  const [motionIntensity, setMotionIntensity] = useState(5.0);
  const [enhancePrompt, setEnhancePrompt] = useState(true);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VideoGenerationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8001/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          negative_prompt: negativePrompt,
          duration_seconds: duration,
          fps,
          aspect_ratio: aspectRatio,
          camera_motion: cameraMotion,
          motion_intensity: motionIntensity,
          enhance_prompt: enhancePrompt
        })
      });

      if (!response.ok) {
        throw new Error(`Generation failed with HTTP status ${response.status}`);
      }

      const data: VideoGenerationResponse = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local video engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Film className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
              Text to Video Synthesizer
            </h1>
            <p className="text-xs text-slate-400">Tool #2 &bull; Xennials Local AI Studio</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            100% Local Air-Gapped
          </span>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form Panel */}
        <section className="lg:col-span-5 flex flex-col gap-6 bg-[#0f172a]/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
          <form onSubmit={handleGenerate} className="flex flex-col gap-5">
            {/* Prompt */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Video Motion Prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. An astronaut exploring glowing crystals in an ancient subterranean cavern..."
                className="w-full h-28 bg-[#0b0f19] border border-white/10 rounded-xl p-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none transition"
                required
              />
            </div>

            {/* Quick Inspiration Pills */}
            <div className="flex flex-wrap gap-1.5">
              {[
                "Cyberpunk flying car entering rain-drenched neon metropolis",
                "Deep sea bioluminescent jellyfish swimming upward",
                "Sun rising over snow-capped alpine peaks with misty clouds"
              ].map((pill, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPrompt(pill)}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 border border-white/5 transition"
                >
                  {pill.slice(0, 32)}...
                </button>
              ))}
            </div>

            {/* Camera Motion */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Camera Motion Dynamic
              </label>
              <div className="grid grid-cols-3 gap-2">
                {CAMERA_OPTIONS.map((cam) => (
                  <button
                    key={cam.id}
                    type="button"
                    onClick={() => setCameraMotion(cam.id)}
                    className={`p-2.5 rounded-xl border text-left flex flex-col gap-0.5 transition ${
                      cameraMotion === cam.id
                        ? 'bg-indigo-600/20 border-indigo-500 text-indigo-200'
                        : 'bg-[#0b0f19] border-white/5 text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <span className="text-xs font-semibold">{cam.label}</span>
                    <span className="text-[10px] text-slate-400">{cam.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio & FPS */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Aspect Ratio
                </label>
                <div className="grid grid-cols-3 gap-1.5 bg-[#0b0f19] p-1 rounded-xl border border-white/10">
                  {(['16:9', '9:16', '1:1'] as AspectRatio[]).map((ratio) => (
                    <button
                      key={ratio}
                      type="button"
                      onClick={() => setAspectRatio(ratio)}
                      className={`py-1.5 text-xs font-medium rounded-lg transition ${
                        aspectRatio === ratio
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Frame Rate (FPS)
                </label>
                <div className="grid grid-cols-3 gap-1.5 bg-[#0b0f19] p-1 rounded-xl border border-white/10">
                  {([16, 24, 30] as FPS[]).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFps(f)}
                      className={`py-1.5 text-xs font-medium rounded-lg transition ${
                        fps === f
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {f}fps
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Duration Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold uppercase tracking-wider text-slate-400">Duration</span>
                <span className="text-indigo-400 font-mono font-semibold">{duration} seconds</span>
              </div>
              <input
                type="range"
                min="2"
                max="6"
                step="1"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full accent-indigo-500 bg-[#0b0f19] h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Motion Intensity Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold uppercase tracking-wider text-slate-400">Motion Intensity</span>
                <span className="text-pink-400 font-mono font-semibold">{motionIntensity.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="10.0"
                step="0.5"
                value={motionIntensity}
                onChange={(e) => setMotionIntensity(Number(e.target.value))}
                className="w-full accent-pink-500 bg-[#0b0f19] h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Enhance prompt toggle */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#0b0f19] border border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span className="text-xs text-slate-300 font-medium">Local LLM Motion Director</span>
              </div>
              <input
                type="checkbox"
                checked={enhancePrompt}
                onChange={(e) => setEnhancePrompt(e.target.checked)}
                className="h-4 w-4 accent-indigo-500 rounded cursor-pointer"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Synthesizing Temporal Motion...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  Generate Video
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
                  <div className="w-16 h-16 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin" />
                  <Video className="w-6 h-6 text-indigo-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Rendering Video Sequences</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Sampling latent frames with AnimateDiff temporal attention matrices...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <Film className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">No Video Generated Yet</h3>
                <p className="text-xs text-slate-500">
                  Configure your camera trajectory and prompt on the left, then click Generate Video.
                </p>
              </div>
            )}

            {error && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs text-center max-w-md">
                <p className="font-semibold">Generation Notice</p>
                <p className="mt-1 text-slate-300">{error}</p>
              </div>
            )}

            {!loading && result && (
              <div className="w-full flex flex-col gap-4">
                <div className="relative rounded-xl overflow-hidden border border-white/15 bg-black flex items-center justify-center shadow-2xl">
                  {result.video_url.endsWith('.mp4') ? (
                    <video
                      src={result.video_url}
                      controls
                      autoPlay
                      loop
                      className="w-full max-h-[460px] object-contain"
                    />
                  ) : (
                    <img
                      src={result.video_url}
                      alt="Rendered Sequence"
                      className="w-full max-h-[460px] object-contain"
                    />
                  )}
                </div>

                {/* Metadata & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0f19] border border-white/10 text-xs">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-indigo-400" />
                      {result.inference_time_ms}ms
                    </span>
                    <span>&bull;</span>
                    <span>{result.dimensions.width}x{result.dimensions.height}</span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.camera_motion.replace('_', ' ')}</span>
                    <span>&bull;</span>
                    <span>{result.fps} FPS</span>
                  </div>

                  <a
                    href={result.video_url}
                    download="generated_video.mp4"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Video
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
