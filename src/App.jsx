import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Compass } from 'lucide-react';
import Navbar from './components/ModernAgentic/Navbar';
import Footer from './components/ModernAgentic/Footer';
const AIChatAssistant = lazy(() => import('./components/AIChatAssistant/AIChatAssistant'));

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
const SystemGuidePage = lazy(() => import('./pages/SystemGuidePage/SystemGuidePage'));
const BlogPage = lazy(() => import('./pages/Blog/BlogPage'));
const IntakePage = lazy(() => import('./pages/IntakePage/IntakePage'));
const DeliverPage = lazy(() => import('./pages/DeliverPage/DeliverPage'));
const SocialKitPage = lazy(() => import('./pages/SocialKitPage/SocialKitPage'));

const SystemBlueprintModal = lazy(() => import('./components/ModernAgentic/SystemBlueprintModal'));

const PageLoader = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-indigo-500 bg-[#070a13]">
    <div className="w-10 h-10 border-2 border-white/10 border-t-indigo-500 rounded-full animate-spin" />
    <span className="text-xs font-mono tracking-widest text-slate-400">
      INITIALIZING AUTONOMOUS MESH...
    </span>
  </div>
);

const PlaygroundRouteRedirect = () => {
  React.useEffect(() => {
    window.location.replace('/playground.html');
  }, []);
  return <PageLoader />;
};

const ToolsRouteRedirect = () => {
  React.useEffect(() => {
    window.location.replace('/tools.html');
  }, []);
  return <PageLoader />;
};

function App() {
  const [blueprintModalOpen, setBlueprintModalOpen] = React.useState(false);

  React.useEffect(() => {
    const handleOpen = () => setBlueprintModalOpen(true);
    window.addEventListener('open-system-blueprint', handleOpen);
    window.addEventListener('open-system-guide', handleOpen);
    
    // Keyboard shortcut '?' or Shift + / opens guide
    const handleKeyDown = (e) => {
      if (e.key === '?' && !['INPUT', 'TEXTAREA'].includes(e.target?.tagName)) {
        setBlueprintModalOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Viewport-aware video playback optimizer: pauses off-screen videos to save GPU/CPU
    let io;
    let mo;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const video = entry.target;
            if (entry.isIntersecting) {
              if (video.paused && video.autoplay) {
                video.play().catch(() => {});
              }
            } else if (!video.paused) {
              video.pause();
            }
          });
        },
        { rootMargin: '200px 0px', threshold: 0.05 }
      );

      const observeVideos = (root = document) => {
        root.querySelectorAll?.('video').forEach((v) => {
          if (!v.dataset.ioBound) {
            v.dataset.ioBound = '1';
            io.observe(v);
          }
        });
      };

      observeVideos();
      mo = new MutationObserver(() => observeVideos());
      mo.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      window.removeEventListener('open-system-blueprint', handleOpen);
      window.removeEventListener('open-system-guide', handleOpen);
      window.removeEventListener('keydown', handleKeyDown);
      io?.disconnect();
      mo?.disconnect();
    };
  }, []);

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

            {/* Interactive System Blueprint & Workflow Infographics Guide */}
            <Route path="/guide" element={<SystemGuidePage />} />
            <Route path="/blueprint" element={<SystemGuidePage />} />
            <Route path="/infographics" element={<SystemGuidePage />} />

            {/* Unified Single-Pane Blog & Playbooks (Directory + Article Reader) */}
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPage />} />

            {/* High-Converting Money Pages */}
            <Route path="/roi-calculator" element={<ROIPage />} />
            <Route path="/roi" element={<ROIPage />} />
            <Route path="/book" element={<BookingPage />} />
            <Route path="/booking" element={<BookingPage />} />

            {/* Self-Serve SOW Intake & Client Delivery Vault */}
            <Route path="/intake" element={<IntakePage />} />
            <Route path="/deliver" element={<DeliverPage />} />
            <Route path="/social-kit" element={<SocialKitPage />} />

            {/* Founder Resume & Executive Dossier */}
            <Route path="/resume" element={<Resume />} />
            <Route path="/cv" element={<Resume />} />
            <Route path="/founder" element={<Resume />} />

            {/* Standalone Playground & Tools Redirects */}
            <Route path="/playground" element={<PlaygroundRouteRedirect />} />
            <Route path="/playground/*" element={<PlaygroundRouteRedirect />} />
            <Route path="/tools" element={<ToolsRouteRedirect />} />
            <Route path="/tools/*" element={<ToolsRouteRedirect />} />

            {/* Catch-all Fallback */}
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>

      {/* Floating System Blueprint & Navigation Navigator Trigger */}
      <button
        onClick={() => setBlueprintModalOpen(true)}
        className="fixed bottom-6 right-24 z-40 px-3.5 py-2 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-amber-500/40 hover:border-amber-400 text-amber-300 shadow-2xl backdrop-blur-xl flex items-center gap-2 text-xs font-mono transition-all group hover:scale-105"
        title="Interactive System Blueprint & Infographics Guide (Press ?)"
      >
        <Compass className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform" />
        <span className="hidden sm:inline font-sans font-semibold">System Blueprint</span>
        <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-300 font-mono">Guide</span>
      </button>

      {/* Global Interactive System Blueprint Modal (Lazy-mounted on demand) */}
      {blueprintModalOpen && (
        <Suspense fallback={null}>
          <SystemBlueprintModal 
            isOpen={blueprintModalOpen} 
            onClose={() => setBlueprintModalOpen(false)} 
          />
        </Suspense>
      )}

      {/* Global Modern Agentic Footer */}
      <Footer />

      {/* Autonomous AI Chat Assistant */}
      <Suspense fallback={null}>
        <AIChatAssistant />
      </Suspense>
    </div>
  );
}

export default App;
