import React, { useEffect, lazy, Suspense } from 'react';
import Hero from '../../components/ModernAgentic/Hero';
import TrustBanner from '../../components/ModernAgentic/TrustBanner';
import Marquee from '../../components/ModernAgentic/Marquee';
import PersonaSelector from '../../components/ModernAgentic/PersonaSelector';

const MeshVisualizer = lazy(() => import('../../components/ModernAgentic/MeshVisualizer'));
const SolutionsToggle = lazy(() => import('../../components/ModernAgentic/SolutionsToggle'));
const SovereigntyComparison = lazy(() => import('../../components/ModernAgentic/SovereigntyComparison'));
const BentoFeatures = lazy(() => import('../../components/ModernAgentic/BentoFeatures'));
const AgentFleet = lazy(() => import('../../components/ModernAgentic/AgentFleet'));
const AgentTerminal = lazy(() => import('../../components/ModernAgentic/AgentTerminal'));
const WorkflowArtifacts = lazy(() => import('../../components/ModernAgentic/WorkflowArtifacts'));
const CaseStudiesCarousel = lazy(() => import('../../components/ModernAgentic/CaseStudiesCarousel'));
const ROICalculator = lazy(() => import('../../components/ModernAgentic/ROICalculator'));
const ModelRouterDemo = lazy(() => import('../../components/ModernAgentic/ModelRouterDemo'));
const EnterpriseGrid = lazy(() => import('../../components/ModernAgentic/EnterpriseGrid'));
const DeliveryTimelineInfographic = lazy(() => import('../../components/ModernAgentic/DeliveryTimelineInfographic'));
const Pricing = lazy(() => import('../../components/ModernAgentic/Pricing'));
const InfraAccordion = lazy(() => import('../../components/ModernAgentic/InfraAccordion'));
const FAQSection = lazy(() => import('../../components/ModernAgentic/FAQSection'));
const BookingSection = lazy(() => import('../../components/ModernAgentic/BookingSection'));

const SectionFallback = () => <div className="min-h-[160px]" aria-hidden="true" />;

const Home = () => {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  const handleOpenBooking = () => {
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 overflow-x-hidden selection:bg-indigo-500 selection:text-white">
      {/* Above-the-fold Critical Render Path */}
      <Hero onOpenBooking={handleOpenBooking} />
      <TrustBanner />
      <Marquee />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PersonaSelector />
      </div>

      {/* Below-the-fold Code-Split Pipeline */}
      <Suspense fallback={<SectionFallback />}>
        <MeshVisualizer />
        <SolutionsToggle />
        <SovereigntyComparison />
        <BentoFeatures />
        <AgentFleet />
        <AgentTerminal />
        <WorkflowArtifacts />
        <CaseStudiesCarousel />
        <ROICalculator />
        <ModelRouterDemo />
        <EnterpriseGrid />
        <DeliveryTimelineInfographic />
        <Pricing onOpenBooking={handleOpenBooking} />
        <InfraAccordion />
        <FAQSection />
        <BookingSection />
      </Suspense>
    </div>
  );
};

export default Home;
