import React, { useState } from 'react';
import { 
  Utensils, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  Flame, 
  Camera, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle
} from 'lucide-react';
import { Cuisine, FoodLighting, FoodVisualResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8029';

export function App() {
  const [dishDescription, setDishDescription] = useState<string>('double Wagyu smash burger with melted aged cheddar, caramelized shallots and truffle aioli on toasted brioche');
  const [cuisine, setCuisine] = useState<Cuisine>('artisanal_burger');
  const [stylingLighting, setStylingLighting] = useState<FoodLighting>('hero_45deg');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<FoodVisualResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const cuisines: { id: Cuisine; label: string; desc: string; icon: string }[] = [
    { id: 'artisanal_burger', label: 'Gourmet Burger & BBQ', desc: 'Smash patties, melted cheddar & toasted brioche', icon: '🍔' },
    { id: 'italian_pizza_pasta', label: 'Woodfired Italian', desc: 'Blistered crust pizza & rich handmade pasta', icon: '🍕' },
    { id: 'japanese_ramen', label: 'Artisanal Ramen & Sushi', desc: 'Steaming tonkotsu broth, chashu & sashimi', icon: '🍜' },
    { id: 'french_patisserie', label: 'French Patisserie', desc: 'Mille-feuille, soufflés & glossy fruit tarts', icon: '🥐' },
    { id: 'healthy_macro_bowl', label: 'Superfood Macro Bowl', desc: 'Sesame salmon, ripe avocado fan & grain bowls', icon: '🥗' },
  ];

  const lightings: { id: FoodLighting; label: string; desc: string }[] = [
    { id: 'hero_45deg', label: '45° Hero Angle', desc: 'Professional studio softbox depth of field' },
    { id: 'steam_plume', label: 'Hot Steam Plumes', desc: 'Delicate rising vapors & sizzling surface glisten' },
    { id: 'flatlay_overhead', label: 'Overhead Flatlay', desc: 'Editorial menu top-down rustic presentation' },
  ];

  const handleGenerate = async () => {
    if (!dishDescription.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dish_description: dishDescription,
          cuisine,
          styling_lighting: stylingLighting,
        }),
      });
      if (!res.ok) {
        throw new Error(`Generation failed with code ${res.status}`);
      }
      const data: FoodVisualResponse = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error connecting to gourmet food synthesizer');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(dishDescription);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!result?.image_url) return;
    const link = document.createElement('a');
    link.href = result.image_url;
    link.download = `food-${cuisine}-${Date.now()}.svg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col font-sans selection:bg-amber-500/30">
      {/* Top Navbar */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-orange-500 to-red-500 flex items-center justify-center shadow-lg shadow-amber-600/20">
            <Utensils className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Gourmet Food Visuals Generator
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
                100% Local AI
              </span>
            </h1>
            <p className="text-xs text-zinc-400">Editorial Menu Photography & Culinary Visual Synthesizer</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4" />
            <span>Air-Gapped & Private</span>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm space-y-6 shadow-xl">
            {/* Dish Description */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-200 flex justify-between items-center">
                <span>Dish Name & Culinary Ingredients</span>
                <button 
                  onClick={handleCopyPrompt}
                  className="text-xs text-zinc-400 hover:text-amber-400 flex items-center gap-1 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-zinc-400" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </label>
              <textarea 
                rows={3}
                value={dishDescription}
                onChange={(e) => setDishDescription(e.target.value)}
                placeholder="Describe food textures, garnishes, sauce drizzles, plating style..."
                className="w-full bg-zinc-950/80 border border-zinc-700 rounded-xl p-3.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition resize-none"
              />
            </div>

            {/* Cuisine Selector */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-400" />
                <span>Cuisine Category</span>
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {cuisines.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCuisine(c.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      cuisine === c.id 
                        ? 'bg-amber-500/15 border-amber-500/70 shadow-md shadow-amber-500/10 text-white' 
                        : 'bg-zinc-950/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800/40 hover:text-zinc-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{c.icon}</span>
                      <div>
                        <div className="text-sm font-medium">{c.label}</div>
                        <div className="text-xs text-zinc-500">{c.desc}</div>
                      </div>
                    </div>
                    {cuisine === c.id && <div className="w-2 h-2 rounded-full bg-amber-400 shadow-sm shadow-amber-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Styling & Lighting Angle */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                <Camera className="w-4 h-4 text-orange-400" />
                <span>Food Styling & Camera Angle</span>
              </label>
              <div className="grid grid-cols-1 gap-2">
                {lightings.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setStylingLighting(l.id)}
                    className={`flex items-center justify-between p-2.5 rounded-lg text-xs font-medium border text-left transition ${
                      stylingLighting === l.id
                        ? 'bg-zinc-800 border-amber-500 text-white shadow-sm'
                        : 'bg-zinc-950/40 border-zinc-800 text-zinc-400 hover:bg-zinc-800/40'
                    }`}
                  >
                    <span className="font-semibold text-zinc-200">{l.label}</span>
                    <span className="text-zinc-500 text-[11px]">{l.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !dishDescription.trim()}
              className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:opacity-95 active:scale-[0.99] disabled:opacity-50 text-white shadow-xl shadow-amber-600/20 flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Styling Gourmet Dish...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Menu Visual
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-sm font-semibold text-zinc-300">Culinary Plating Preview</span>
              </div>
              {result && (
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 text-xs font-semibold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  Download Menu Photo
                </button>
              )}
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm flex items-center gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex-1 flex items-center justify-center min-h-[400px] bg-zinc-950/70 rounded-xl border border-zinc-800 p-6 relative overflow-hidden">
              {loading ? (
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-xl bg-amber-500/20 animate-ping" />
                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-amber-600 to-red-500 flex items-center justify-center text-white">
                      <Utensils className="w-8 h-8 animate-bounce" />
                    </div>
                  </div>
                  <p className="text-sm text-zinc-400">Rendering mouthwatering glisten & rising steam...</p>
                </div>
              ) : result ? (
                <div className="flex flex-col items-center gap-4 max-w-full">
                  <img 
                    src={result.image_url} 
                    alt="Generated food visual"
                    className="max-h-[460px] w-auto rounded-xl shadow-2xl border border-zinc-800"
                  />
                  <div className="text-center px-4 max-w-md">
                    <p className="text-xs text-zinc-400 italic">"{result.dish_description}"</p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-3 max-w-sm">
                  <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-600">
                    <Utensils className="w-8 h-8" />
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-300">Ready to Plate</h3>
                  <p className="text-xs text-zinc-500">
                    Input gourmet recipes or select a signature cuisine to synthesize restaurant-grade food visuals on local hardware.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Metadata */}
            {result && (
              <div className="mt-6 pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between text-xs text-zinc-500 gap-4">
                <div className="flex items-center gap-4">
                  <span>Engine: <strong className="text-zinc-300 font-mono">{result.engine}</strong></span>
                  <span>Render Time: <strong className="text-zinc-300 font-mono">{result.inference_time_ms}ms</strong></span>
                  <span>Cuisine: <strong className="text-zinc-300 font-mono">{result.cuisine}</strong></span>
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
