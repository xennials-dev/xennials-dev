import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Sparkles, Cpu, Layers, Activity, Volume2, VolumeX, Maximize2 } from 'lucide-react';
import BorderBeam from './BorderBeam';

const chapters = [
  { time: 0, label: 'Inbound Webhook Ingest' },
  { time: 4, label: 'Hermes Reasoning Engine' },
  { time: 8, label: 'Ollama Edge Extraction' },
  { time: 12, label: 'Odoo 18 General Ledger Post' }
];

const HeroVideoPlayer = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const restart = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    videoRef.current.play();
    setIsPlaying(true);
  };

  return (
    <div className="relative rounded-3xl bg-slate-900/90 border border-indigo-500/30 p-2 sm:p-4 shadow-2xl overflow-hidden backdrop-blur-2xl">
      <BorderBeam color="from-indigo-400 via-amber-400 to-cyan-400" duration={8} />

      {/* Programmatic Rendering Header Tag */}
      <div className="flex items-center justify-between px-3 py-2 text-xs font-mono border-b border-white/10 mb-2">
        <div className="flex items-center gap-2 text-indigo-300 font-semibold">
          <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span>AUTONOMOUS ARCHITECTURE FLOW</span>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-slate-400">
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono">
            4K Remotion Stream
          </span>
          <span>Latency: 38ms</span>
        </div>
      </div>

      {/* Video Viewport */}
      <div className="relative rounded-2xl overflow-hidden aspect-video bg-black/80 flex items-center justify-center group">
        <video
          ref={videoRef}
          src="/videos/002_Prompt-Abstract-high-tech-visual-of-an-autonomous-_a.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />

        {/* Floating Chapter Status Overlay */}
        <div className="absolute bottom-4 left-4 right-4 z-20 pointer-events-none flex flex-wrap items-center justify-between gap-2">
          <div className="bg-slate-950/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-2 text-xs font-mono text-slate-200">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
            <span>Active Pipeline: <strong className="text-amber-300">FastAPI &rarr; Hermes &rarr; Odoo 18</strong></span>
          </div>

          <div className="bg-slate-950/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-[11px] font-mono text-emerald-400">
            99.8% Deterministic Accuracy
          </div>
        </div>

        {/* Hover Controls Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 z-30">
          <div className="flex justify-end gap-2">
            <button
              onClick={toggleMute}
              className="p-2 rounded-lg bg-black/60 hover:bg-black/80 text-white border border-white/10 transition-colors pointer-events-auto"
              aria-label="Toggle Mute"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={restart}
              className="p-2 rounded-lg bg-black/60 hover:bg-black/80 text-white border border-white/10 transition-colors pointer-events-auto"
              aria-label="Restart Video"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-center">
            <button
              onClick={togglePlay}
              className="w-14 h-14 rounded-full bg-indigo-600/90 hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 pointer-events-auto"
              aria-label="Play / Pause"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </button>
          </div>

          {/* Chapter Step Indicators */}
          <div className="grid grid-cols-4 gap-2 pointer-events-auto">
            {chapters.map((ch, idx) => (
              <div
                key={idx}
                className="bg-black/60 border border-white/10 rounded-lg p-2 text-left text-[10px] font-mono text-slate-300"
              >
                <div className="text-slate-500">Step 0{idx + 1}</div>
                <div className="truncate text-slate-200 font-semibold">{ch.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroVideoPlayer;
