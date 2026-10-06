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
const AgentGig = lazy(() => import('./pages/AgentGig/AgentGig'));
const AgentsDirectory = lazy(() => import('./pages/AgentsDirectory/AgentsDirectory'));
const AuditPage = lazy(() => import('./pages/AuditPage/AuditPage'));
const ROIPage = lazy(() => import('./pages/ROIPage/ROIPage'));
const BookingPage = lazy(() => import('./pages/BookingPage/BookingPage'));
const Resume = lazy(() => import('./pages/Resume/Resume'));

const PageLoader = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-indigo-500 bg-[#070a13]">
    <div className="w-10 h-10 border-2 border-white/10 border-t-indigo-500 rounded-full animate-spin" />
    <span className="text-xs font-mono tracking-widest text-slate-400">
      INITIALIZING AUTONOMOUS MESH...
    </span>
  </div>
);

const BlogRouteRedirect = () => {
  React.useEffect(() => {
    window.location.replace('/blog.html');
  }, []);
  return <PageLoader />;
};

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
            
            {/* 5 Productized Agent Gigs & Matching Landing Pages */}
            <Route path="/agents" element={<AgentsDirectory />} />
            <Route path="/gigs" element={<AgentsDirectory />} />
            <Route path="/agents/:agentId" element={<AgentGig />} />
            <Route path="/gigs/:agentId" element={<AgentGig />} />

            {/* Productized Paid Entry Point: $750 AI Opportunity Audit */}
            <Route path="/audit" element={<AuditPage />} />

            {/* Live Blog Route Redirect to static / dynamic blog.html */}
            <Route path="/blog" element={<BlogRouteRedirect />} />
            <Route path="/blog/*" element={<BlogRouteRedirect />} />

            {/* High-Converting Money Pages */}
            <Route path="/roi-calculator" element={<ROIPage />} />
            <Route path="/roi" element={<ROIPage />} />
            <Route path="/book" element={<BookingPage />} />
            <Route path="/booking" element={<BookingPage />} />

            {/* Founder Resume & Executive Dossier */}
            <Route path="/resume" element={<Resume />} />
            <Route path="/cv" element={<Resume />} />
            <Route path="/founder" element={<Resume />} />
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
