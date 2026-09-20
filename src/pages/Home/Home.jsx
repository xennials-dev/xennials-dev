import React, { useEffect } from 'react';
import Navbar from '../../components/ModernAgentic/Navbar';
import Hero from '../../components/ModernAgentic/Hero';
import HeroVideoPlayer from '../../components/ModernAgentic/HeroVideoPlayer';
import TrustBanner from '../../components/ModernAgentic/TrustBanner';
import Marquee from '../../components/ModernAgentic/Marquee';
import PersonaSelector from '../../components/ModernAgentic/PersonaSelector';
import MeshVisualizer from '../../components/ModernAgentic/MeshVisualizer';
import SolutionsToggle from '../../components/ModernAgentic/SolutionsToggle';
import BentoFeatures from '../../components/ModernAgentic/BentoFeatures';
import AgentFleet from '../../components/ModernAgentic/AgentFleet';
import AgentTerminal from '../../components/ModernAgentic/AgentTerminal';
import WorkflowArtifacts from '../../components/ModernAgentic/WorkflowArtifacts';
import CaseStudiesCarousel from '../../components/ModernAgentic/CaseStudiesCarousel';
import ROICalculator from '../../components/ModernAgentic/ROICalculator';
import ModelRouterDemo from '../../components/ModernAgentic/ModelRouterDemo';
import EnterpriseGrid from '../../components/ModernAgentic/EnterpriseGrid';
import Pricing from '../../components/ModernAgentic/Pricing';
import InfraAccordion from '../../components/ModernAgentic/InfraAccordion';
import FAQSection from '../../components/ModernAgentic/FAQSection';
import BookingSection from '../../components/ModernAgentic/BookingSection';
import Footer from '../../components/ModernAgentic/Footer';

const Home = () => {
  useEffect(() => {
    // Smooth scroll behavior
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
      {/* Floating Modern Agentic Navbar with GitHub, Discord & Docs */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Hero with Liquid Motion & Video 002 */}
      <Hero onOpenBooking={handleOpenBooking} />

      {/* Programmatic Remotion Architecture Walkthrough (Above the Fold) */}
      <HeroVideoPlayer />

      {/* 1. Social Proof: Grayscale Infinite-Scroll Logo Banner */}
      <TrustBanner />

      {/* Infinite Ecosystem Marquee */}
      <Marquee />

      {/* 2. Brand Persona Matrix with "Time-to-Value" Developer Snippet */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PersonaSelector />
      </div>

      {/* 4. Live Node / Mesh Visualizer: P2P Topology Map & Dynamic 38ms Telemetry */}
      <MeshVisualizer />

      {/* 5. Industry-Specific Solution Templates: Logistics & Freight, SaaS, Healthcare, CPA */}
      <SolutionsToggle />

      {/* Bento Grid Features with Video 008 (Mesh Topology) & Video 007 (Odoo ERP) */}
      <BentoFeatures />

      {/* Autonomous Agent Fleet with Video 003 (DeepTutor) */}
      <AgentFleet />

      {/* 6. Interactive Agent CLI Sandbox: Streaming Real-time Multi-Agent Execution */}
      <AgentTerminal />

      {/* Interactive Workflow Lifecycle & Code Artifacts with Video 006 */}
      <WorkflowArtifacts />

      {/* 1. Social Proof: Sub-50ms Case Studies Carousel (LTL Freight, HealthTech, Global E-commerce, CPA) */}
      <CaseStudiesCarousel />

      {/* Real-time ROI Calculator with Dynamic Sliders & Video 005 */}
      <ROICalculator />

      {/* Zero-Downtime Multi-LLM Failover Router with Video 004 */}
      <ModelRouterDemo />

      {/* Enterprise Security & SOC 2 Compliance Grid */}
      <EnterpriseGrid />

      {/* Transparent Tiered Pricing with Annual/Monthly Toggle */}
      <Pricing onOpenBooking={handleOpenBooking} />

      {/* 8. Hardware & Infrastructure Requirements: 8B, 14B, 32B, 70B VRAM & GPU Sizing */}
      <InfraAccordion />

      {/* Architectural FAQ Accordion */}
      <FAQSection />

      {/* Enterprise Consultation & Fleet Deployment Booking with CRM & Bot Automation */}
      <BookingSection />

      {/* 7. Modern Agentic Footer with Live Status Beacon & Community Links */}
      <Footer />
    </div>
  );
};

export default Home;
