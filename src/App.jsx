import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/ModernAgentic/Navbar';
import Footer from './components/ModernAgentic/Footer';
import AIChatAssistant from './components/AIChatAssistant/AIChatAssistant';

const Home = lazy(() => import('./pages/Home/Home'));
const About = lazy(() => import('./pages/About/About'));
const Services = lazy(() => import('./pages/Services/Services'));
const Pricing = lazy(() => import('./pages/Pricing/Pricing'));
const FAQ = lazy(() => import('./pages/FAQ/FAQ'));
const Contact = lazy(() => import('./pages/Contact/Contact'));

const PageLoader = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-indigo-500 bg-[#070a13]">
    <div className="w-10 h-10 border-2 border-white/10 border-t-indigo-500 rounded-full animate-spin" />
    <span className="text-xs font-mono tracking-widest text-slate-400">
      INITIALIZING AUTONOMOUS MESH...
    </span>
  </div>
);

function App() {
  return (
    <div className="app bg-[#070a13] min-h-screen text-slate-100 font-sans selection:bg-indigo-500 selection:text-white flex flex-col">
      {/* Global Sticky Modern Agentic Navbar */}
      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </main>

      {/* Global Modern Agentic Footer */}
      <Footer />

      {/* Autonomous AI Chat Assistant */}
      <AIChatAssistant />
    </div>
  );
}

export default App;
