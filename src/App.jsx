import React, { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import StickyCTA from './components/StickyCTA/StickyCTA';
import AIChatAssistant from './components/AIChatAssistant/AIChatAssistant';

const Home = lazy(() => import('./pages/Home/Home'));
const About = lazy(() => import('./pages/About/About'));
const Services = lazy(() => import('./pages/Services/Services'));
const Pricing = lazy(() => import('./pages/Pricing/Pricing'));
const FAQ = lazy(() => import('./pages/FAQ/FAQ'));
const Contact = lazy(() => import('./pages/Contact/Contact'));

const PageLoader = () => (
  <div style={{
    minHeight: '60vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    gap: '1rem',
    color: '#6366f1',
    backgroundColor: '#070a13'
  }}>
    <div style={{
      width: '40px',
      height: '40px',
      border: '3px solid rgba(255, 255, 255, 0.1)',
      borderTopColor: '#6366f1',
      borderRadius: '50%',
      animation: 'spin 0.8s linear infinite'
    }} />
    <span style={{ fontSize: '0.85rem', letterSpacing: '0.1em', fontFamily: 'monospace', color: '#94a3b8' }}>
      INITIALIZING AUTONOMOUS MESH...
    </span>
  </div>
);

function App() {
  const location = useLocation();
  const isModernHome = location.pathname === '/';

  return (
    <div className="app bg-[#070a13] min-h-screen text-slate-100 font-sans">
      {!isModernHome && <Navbar />}
      <main>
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
      {!isModernHome && <Footer />}
      {!isModernHome && <StickyCTA />}
      <AIChatAssistant />
    </div>
  );
}

export default App;
