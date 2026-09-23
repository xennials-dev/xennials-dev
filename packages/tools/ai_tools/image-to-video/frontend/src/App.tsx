import React, { useState, useRef } from 'react';
import { Upload, Play, Film, Sliders, Download, RefreshCw, Sparkles, ShieldCheck, Clock, Video } from 'lucide-react';
import { CameraMotion, ImageToVideoResponse } from './types';

const MOTION_PRESETS: { id: CameraMotion; label: string; desc: string }[] = [
  { id: 'zoom_in', label: 'Push In / Zoom', desc: 'Forward optical dolly toward focal center' },
  { id: 'pan_right', label: 'Pan Right', desc: 'Smooth rightward horizontal tracking' },
  { id: 'pan_left', label: 'Pan Left', desc: 'Cinematic leftward sweep' },
  { id: 'fluid_ambient', label: 'Organic Ambient', desc: 'Breathing atmospheric motion & physics' },
];

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('Animate with smooth cinematic motion');
  const [motionBucketId, setMotionBucketId] = useState(127);
  const [fps, setFps] = useState<12 | 24>(24);
  const [cameraMotion, setCameraMotion] = useState<CameraMotion>('zoom_in');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ImageToVideoResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      setImage(ev.target?.result as string);
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) {
      setError('Please upload a source frame image.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8004/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image,
          prompt,
          motion_bucket_id: motionBucketId,
          fps,
          camera_motion: cameraMotion
        })
      });

      if (!response.ok) {
        throw new Error(`Animation failed with HTTP status ${response.status}`);
      }

      const data: ImageToVideoResponse = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local SVD engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Film className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-emerald-200 to-teal-400 bg-clip-text text-transparent">
              Image to Video Animator
            </h1>
            <p className="text-xs text-slate-400">Tool #5 &bull; Xennials Local AI Studio</p>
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
            {/* Image Ingestion */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Initial Frame Image
              </label>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
              {image ? (
                <div className="relative group rounded-xl overflow-hidden border border-white/10 max-h-48 flex items-center justify-center bg-black/40">
                  <img src={image} alt="Source Frame" className="w-full h-48 object-cover" />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs font-semibold text-white transition gap-2"
                  >
                    <Upload className="w-4 h-4" /> Replace Frame
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-white/10 hover:border-emerald-500/50 rounded-xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#0b0f19] transition"
                >
                  <Upload className="w-6 h-6 text-slate-400" />
                  <p className="text-xs font-medium text-slate-300">Click or Drag & Drop image</p>
                  <p className="text-[11px] text-slate-500">Supports portraits, concept art & photos</p>
                </div>
              )}
            </div>

            {/* Motion Presets */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Camera Motion Dynamic
              </label>
              <div className="grid grid-cols-2 gap-2">
                {MOTION_PRESETS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setCameraMotion(m.id)}
                    className={`p-2.5 rounded-xl border text-left flex flex-col gap-0.5 transition ${
                      cameraMotion === m.id
                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-200'
                        : 'bg-[#0b0f19] border-white/5 text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <span className="text-xs font-semibold">{m.label}</span>
                    <span className="text-[10px] text-slate-500 line-clamp-1">{m.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Motion Bucket Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold uppercase tracking-wider text-slate-400">Motion Magnitude</span>
                <span className="text-emerald-400 font-mono font-semibold">Bucket {motionBucketId}</span>
              </div>
              <input
                type="range"
                min="1"
                max="255"
                step="1"
                value={motionBucketId}
                onChange={(e) => setMotionBucketId(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-[#0b0f19] h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>Subtle Drift (1)</span>
                <span>High Dynamics (255)</span>
              </div>
            </div>

            {/* FPS Toggle */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Frame Rate
              </label>
              <div className="grid grid-cols-2 gap-2 bg-[#0b0f19] p-1 rounded-xl border border-white/10">
                {([12, 24] as const).map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setFps(rate)}
                    className={`py-1.5 text-xs font-medium rounded-lg transition ${
                      fps === rate
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {rate} FPS {rate === 24 ? '(Smooth)' : '(Cinematic 12fps)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Prompt Guidance */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Motion Guidance Prompt
              </label>
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Flowing hair in the wind, dramatic camera zoom..."
                className="w-full bg-[#0b0f19] border border-white/10 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Generating Latent Motion Frames...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  Animate Image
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
                  <div className="w-16 h-16 rounded-full border-4 border-emerald-500/20 border-t-emerald-500 animate-spin" />
                  <Video className="w-6 h-6 text-emerald-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Executing Stable Video Diffusion</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Synthesizing temporal attention flow across 25 sequential latent states...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <Film className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">No Animation Rendered</h3>
                <p className="text-xs text-slate-500">
                  Upload an image on the left and set your motion parameters to animate.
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
                      alt="Animated Sequence"
                      className="w-full max-h-[460px] object-contain"
                    />
                  )}
                </div>

                {/* Metadata & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0f19] border border-white/10 text-xs">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" />
                      {result.inference_time_ms}ms
                    </span>
                    <span>&bull;</span>
                    <span className="capitalize">{result.camera_motion.replace('_', ' ')}</span>
                    <span>&bull;</span>
                    <span>Bucket {result.motion_bucket_id}</span>
                    <span>&bull;</span>
                    <span>{result.fps} FPS</span>
                  </div>

                  <a
                    href={result.video_url}
                    download="animated_image.mp4"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium transition"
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
