import React, { useState, useRef } from 'react';
import { Upload, FileText, Copy, Check, Download, RefreshCw, ShieldCheck, Clock, Code, FileJson, AlignLeft } from 'lucide-react';
import { OCRMode, OCRResponse } from './types';

const MODES: { id: OCRMode; label: string; icon: any; desc: string }[] = [
  { id: 'markdown', label: 'Markdown', icon: FileText, desc: 'Preserves titles, bullet lists, and tables' },
  { id: 'raw', label: 'Plain Text', icon: AlignLeft, desc: 'Verbatim extracted text lines' },
  { id: 'structured_json', label: 'Structured JSON', icon: FileJson, desc: 'Key-value schema for forms and receipts' },
  { id: 'code', label: 'Source Code', icon: Code, desc: 'Preserves code indentation and syntax blocks' },
];

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [mode, setMode] = useState<OCRMode>('markdown');
  const [language, setLanguage] = useState('auto');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OCRResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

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

  const handleExtract = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) {
      setError('Please upload a document or screenshot first.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8006/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image,
          mode,
          language
        })
      });

      if (!response.ok) {
        throw new Error(`Extraction failed with HTTP status ${response.status}`);
      }

      const data: OCRResponse = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Unable to connect to local OCR engine.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result?.text) return;
    navigator.clipboard.writeText(result.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!result?.text) return;
    const ext = mode === 'structured_json' ? 'json' : mode === 'markdown' ? 'md' : 'txt';
    const blob = new Blob([result.text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `extracted_text.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d121f]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center shadow-lg shadow-sky-500/20">
            <FileText className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white via-sky-200 to-blue-400 bg-clip-text text-transparent">
              Image to Text OCR Extractor
            </h1>
            <p className="text-xs text-slate-400">Tool #7 &bull; Xennials Local AI Studio</p>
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
          <form onSubmit={handleExtract} className="flex flex-col gap-5">
            {/* Image Ingestion */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Document / Image File
              </label>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
              {image ? (
                <div className="relative group rounded-xl overflow-hidden border border-white/10 max-h-56 flex items-center justify-center bg-black/40">
                  <img src={image} alt="Document" className="w-full h-56 object-contain" />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs font-semibold text-white transition gap-2"
                  >
                    <Upload className="w-4 h-4" /> Replace Document
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-white/10 hover:border-sky-500/50 rounded-xl p-8 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#0b0f19] transition"
                >
                  <Upload className="w-6 h-6 text-slate-400" />
                  <p className="text-xs font-medium text-slate-300">Click or Drag & Drop document</p>
                  <p className="text-[11px] text-slate-500">Receipts, contracts, invoices, screenshots</p>
                </div>
              )}
            </div>

            {/* Extraction Format */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Output Format
              </label>
              <div className="grid grid-cols-2 gap-2">
                {MODES.map((m) => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMode(m.id)}
                      className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition ${
                        mode === m.id
                          ? 'bg-sky-600/20 border-sky-500 text-sky-200'
                          : 'bg-[#0b0f19] border-white/5 text-slate-400 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="w-3.5 h-3.5" />
                        <span className="text-xs font-semibold">{m.label}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 line-clamp-1">{m.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Language Selection */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Document Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-[#0b0f19] border border-white/10 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/50 transition cursor-pointer"
              >
                <option value="auto">Auto Detect Language</option>
                <option value="eng">English (Latin)</option>
                <option value="spa">Spanish</option>
                <option value="fra">French</option>
                <option value="deu">German</option>
                <option value="chi_sim">Chinese (Simplified)</option>
                <option value="jpn">Japanese</option>
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 px-4 rounded-xl font-medium text-sm bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 text-white hover:opacity-95 disabled:opacity-50 transition shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Extracting Text Lines...
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4" />
                  Extract Text Content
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
                  <div className="w-16 h-16 rounded-full border-4 border-sky-500/20 border-t-sky-500 animate-spin" />
                  <FileText className="w-6 h-6 text-sky-400 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-200">Executing Optical Character Recognition</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Scanning bounding boxes and applying neural text decoding...
                  </p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center gap-3 text-slate-500 text-center max-w-sm">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <FileText className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-slate-300">Ready for Document Analysis</h3>
                <p className="text-xs text-slate-500">
                  Upload an image on the left and select your desired format to extract text with zero data leakage.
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
                {/* Header Controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-sky-400" />
                      {result.inference_time_ms}ms
                    </span>
                    <span>&bull;</span>
                    <span>{result.lines_count} lines</span>
                    <span>&bull;</span>
                    <span className="text-emerald-400 font-medium">Confidence: {Math.round(result.confidence * 100)}%</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-200 transition"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                    <button
                      onClick={handleDownload}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-xs text-white font-medium transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </button>
                  </div>
                </div>

                {/* Text View Area */}
                <div className="w-full rounded-xl bg-[#0b0f19] border border-white/10 p-4 font-mono text-xs text-slate-200 overflow-y-auto max-h-[380px] leading-relaxed whitespace-pre-wrap select-all">
                  {result.text}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
