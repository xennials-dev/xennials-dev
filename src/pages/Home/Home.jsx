import React, { useEffect } from 'react';
import Navbar from '../../components/ModernAgentic/Navbar';
import Hero from '../../components/ModernAgentic/Hero';
import Marquee from '../../components/ModernAgentic/Marquee';
import PersonaSelector from '../../components/ModernAgentic/PersonaSelector';
import BentoFeatures from '../../components/ModernAgentic/BentoFeatures';
import AgentFleet from '../../components/ModernAgentic/AgentFleet';
import WorkflowArtifacts from '../../components/ModernAgentic/WorkflowArtifacts';
import ROICalculator from '../../components/ModernAgentic/ROICalculator';
import ModelRouterDemo from '../../components/ModernAgentic/ModelRouterDemo';
import EnterpriseGrid from '../../components/ModernAgentic/EnterpriseGrid';
import Pricing from '../../components/ModernAgentic/Pricing';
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

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 overflow-x-hidden selection:bg-indigo-500 selection:text-white">
      {/* Floating Modern Agentic Navbar */}
      <Navbar />

      {/* Hero with Liquid Motion & Video 002 */}
      <Hero />

      {/* Infinite Ecosystem Marquee */}
      <Marquee />

      {/* Interactive 4-Persona Brand Lens Switcher */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PersonaSelector />
      </div>

      {/* Bento Grid Features with Video 008 (Mesh Topology) & Video 007 (Odoo ERP) */}
      <BentoFeatures />

      {/* Autonomous Agent Fleet with Video 003 (DeepTutor) */}
      <AgentFleet />

      {/* Interactive Workflow Lifecycle & Code Artifacts with Video 006 */}
      <WorkflowArtifacts />

      {/* Real-time ROI Calculator with Dynamic Sliders & Video 005 */}
      <ROICalculator />

      {/* Zero-Downtime Multi-LLM Failover Router with Video 004 */}
      <ModelRouterDemo />

      {/* Enterprise Security & SOC 2 Compliance Grid */}
      <EnterpriseGrid />

      {/* Transparent Tiered Pricing with Annual/Monthly Toggle */}
      <Pricing />

      {/* Architectural FAQ Accordion */}
      <FAQSection />

      {/* Enterprise Consultation & Fleet Deployment Booking */}
      <BookingSection />

      {/* Modern Agentic Footer with Live Status Beacon */}
      <Footer />
    </div>
  );
};

export default Home;
