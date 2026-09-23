import React, { useState } from 'react';
import { Sparkles, Download, ShieldCheck, Gauge, Shield, Zap, Car } from 'lucide-react';
import { CarConceptResponse } from './types';

export default function App() {
  const [vehicleClass, setVehicleClass] = useState('hypercar');
  const [paintColor, setPaintColor] = useState('liquid_crimson');
  const [finish, setFinish] = useState('metallic');
  const [aeroKit, setAeroKit] = useState('gt_wing');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CarConceptResponse | null>(null);

  const presets = [
    { title: 'Apex Hypercar', vclass: 'hypercar', paint: 'liquid_crimson', aero: 'gt_wing' },
    { title: 'Cyber Cruiser', vclass: 'cyber_hover', paint: 'cyber_cyan', aero: 'active_aero' },
    { title: 'Gold Track GT', vclass: 'track_gt', paint: 'solar_gold', aero: 'carbon_splitter' },
    { title: 'Stealth Interceptor', vclass: 'hypercar', paint: 'matte_obsidian', aero: 'gt_wing' },
    { title: 'Lime Drift Missile', vclass: 'supercar', paint: 'acid_lime', aero: 'carbon_splitter' },
    { title: 'Electric Prototype', vclass: 'hypercar', paint: 'cyber_cyan', aero: 'active_aero' },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const apiUrl = process.env.NODE_ENV === 'production' ? '/api/generate' : 'http://localhost:8041/api/generate';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vehicle_class: vehicleClass,
          paint_color: paintColor,
          finish,
          aero_kit: aeroKit,
        }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!result?.image_data) return;
    const a = document.createElement('a');
    a.href = result.image_data;
    a.download = `car-${vehicleClass}-${paintColor}.svg`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#05060A] text-slate-100 flex flex-col font-sans selection:bg-rose-500/30">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-600/20">
            <Car className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Car Concept Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 font-mono">
                Studio Aerodynamics
              </span>
            </h1>
            <p className="text-xs text-slate-400">Exotic hypercars, concept vehicles & racing aerodynamics</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Air-Gapped & Offline</span>
        </div>
      </header>

      {/* Main Studio */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl backdrop-blur-xl shadow-xl">
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Concept Showroom Presets
            </label>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setVehicleClass(p.vclass);
                    setPaintColor(p.paint);
                    setAeroKit(p.aero);
                  }}
                  className="px-3 py-2 text-xs font-medium bg-slate-800/70 hover:bg-rose-500/20 hover:border-rose-500/30 border border-slate-700/60 rounded-xl text-slate-300 transition-all text-center truncate"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Vehicle Platform
              </label>
              <select
                value={vehicleClass}
                onChange={(e) => setVehicleClass(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
              >
                <option value="hypercar">Twin-Turbo Hypercar</option>
                <option value="supercar">Mid-Engine Supercar</option>
                <option value="cyber_hover">Cyberpunk Grav-Hover</option>
                <option value="track_gt">FIA GT3 Track Racer</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Aerodynamics Package
              </label>
              <select
                value={aeroKit}
                onChange={(e) => setAeroKit(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
              >
                <option value="gt_wing">High-Downforce GT Wing</option>
                <option value="carbon_splitter">Carbon Front Splitter & Canards</option>
                <option value="active_aero">Active Airbrake Flaps</option>
                <option value="streamline">Low-Drag Bonneville Streamline</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Factory Paint Finish
              </label>
              <select
                value={paintColor}
                onChange={(e) => setPaintColor(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
              >
                <option value="liquid_crimson">Liquid Rosso Crimson</option>
                <option value="cyber_cyan">Cyber Neon Aqua</option>
                <option value="matte_obsidian">Matte Obsidian Carbon</option>
                <option value="solar_gold">Solar Gold Metallic</option>
                <option value="acid_lime">Acid Electric Lime</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Coating Surface
              </label>
              <select
                value={finish}
                onChange={(e) => setFinish(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
              >
                <option value="metallic">Deep Clear-Coat Metallic</option>
                <option value="matte">Stealth Satin Matte</option>
                <option value="carbon_weave">Exposed Carbon Fiber Weave</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-rose-600 via-amber-500 to-rose-500 hover:from-rose-700 hover:to-rose-600 active:scale-[0.99] text-white shadow-lg shadow-rose-600/25 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Simulating Wind Tunnel Aerodynamics...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Vehicle Concept</span>
              </>
            )}
          </button>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col items-center justify-center min-h-[520px]">
            {result ? (
              <div className="w-full flex flex-col items-center space-y-6">
                <div className="p-3 rounded-2xl border border-slate-800 bg-black max-w-[540px] w-full flex items-center justify-center shadow-2xl overflow-hidden">
                  <img
                    src={result.image_data}
                    alt={result.vehicle_class}
                    className="w-full h-auto drop-shadow-2xl transition-transform hover:scale-[1.02] duration-300 rounded-xl"
                  />
                </div>
                <div className="flex items-center gap-4 w-full justify-between border-t border-slate-800/80 pt-4 px-2">
                  <div className="text-xs text-slate-400">
                    Platform: <span className="text-rose-400 font-medium uppercase">{result.vehicle_class.replace(/_/g, ' ')}</span> • Color: <span className="text-slate-200 font-medium capitalize">{result.paint_color.replace(/_/g, ' ')}</span>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-xl border border-rose-500/40 shadow-md transition-all active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5 text-rose-400" />
                    Download Concept SVG
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 max-w-sm space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-rose-950/20 border border-rose-900/30 flex items-center justify-center mx-auto text-rose-400">
                  <Gauge className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">Design Bay Ready</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Select vehicle chassis, paint finish, and aero package to render precision automotive concepts.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
