import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Hero from '../../components/Hero/Hero';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import ScrollAnimation from '../../components/ScrollAnimation/ScrollAnimation';
import StatsSection from '../../components/StatsSection/StatsSection';
import Carousel from '../../components/Carousel/Carousel';
import Newsletter from '../../components/Newsletter/Newsletter';
import AutomationPlayground from '../../components/AutomationPlayground/AutomationPlayground';
import CaseStudies from '../../components/CaseStudies/CaseStudies';
import AIComparisonInfographic from '../../components/AIComparisonInfographic/AIComparisonInfographic';
import styles from './Home.module.css';

const Home = () => {
  const location = useLocation();
  const importedWorkflow = location.state?.importedWorkflow;

  useEffect(() => {
    if (importedWorkflow) {
      const el = document.getElementById('playground');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [importedWorkflow]);
  const services = [
    {
      icon: 'fas fa-robot',
      title: 'Intelligent Workflow Automation',
      description: 'Deploy AI agents that learn, adapt, and execute complex business processes autonomously — from data entry to decision-making pipelines.',
    },
    {
      icon: 'fas fa-brain',
      title: 'Custom AI Model Development',
      description: 'Purpose-built machine learning models trained on your data to solve your unique challenges with precision and scalability.',
    },
    {
      icon: 'fas fa-project-diagram',
      title: 'Process Mining & Optimization',
      description: 'Uncover hidden inefficiencies in your operations using advanced process discovery algorithms and implement targeted automation.',
    },
    {
      icon: 'fas fa-database',
      title: 'Data Pipeline Engineering',
      description: 'Architect robust, real-time data pipelines that feed your AI systems with clean, structured, and actionable intelligence.',
    },
    {
      icon: 'fas fa-plug',
      title: 'System Integration',
      description: 'Connect your entire tech stack with intelligent middleware that enables seamless data flow across all platforms and tools.',
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'AI Governance & Compliance',
      description: 'Ensure your automation systems meet regulatory requirements with built-in audit trails, bias detection, and explainability frameworks.',
    },
  ];

  const testimonials = [
    {
      text: 'Xennials transformed our entire operations pipeline. What used to take our team 40 hours per week now runs autonomously with 99.7% accuracy. The ROI was visible within the first month.',
      name: 'Sarah Chen',
      role: 'CTO, Meridian Logistics',
      avatar: 'https://picsum.photos/100/100?random=10',
    },
    {
      text: 'Their AI automation reduced our customer response time from 24 hours to under 3 minutes. The custom models they built understand our domain better than most of our senior analysts.',
      name: 'Marcus Rivera',
      role: 'VP Operations, TechScale Inc.',
      avatar: 'https://picsum.photos/100/100?random=11',
    },
    {
      text: 'We were skeptical about AI automation at first, but Xennials proved the value immediately. They automated 73% of our manual processes and our team can now focus on strategic work.',
      name: 'Dr. Emily Watson',
      role: 'Director of Innovation, HealthCore',
      avatar: 'https://picsum.photos/100/100?random=12',
    },
    {
      text: 'The process mining engagement alone saved us $2.3M annually. Xennials doesn\'t just automate — they fundamentally reimagine how your business operates at the system level.',
      name: 'James Okafor',
      role: 'CEO, FinBridge Capital',
      avatar: 'https://picsum.photos/100/100?random=13',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Audit',
      description: 'We conduct a comprehensive analysis of your current operations, identifying automation opportunities and mapping your existing tech ecosystem.',
    },
    {
      step: '02',
      title: 'Strategy & Architecture',
      description: 'Our team designs a tailored automation blueprint with clear KPIs, integration points, and a phased implementation roadmap.',
    },
    {
      step: '03',
      title: 'Build & Integrate',
      description: 'We develop, test, and deploy your automation systems with rigorous quality assurance and seamless integration into your workflow.',
    },
    {
      step: '04',
      title: 'Optimize & Scale',
      description: 'Continuous monitoring, AI model retraining, and iterative improvements ensure your systems evolve with your business needs.',
    },
  ];

  return (
    <div className={styles.home}>
      <Hero />

      {/* Stats Section */}
      <StatsSection />

      {/* Interactive Automation Playground Sandbox */}
      <AutomationPlayground importedWorkflow={importedWorkflow} />

      {/* Services Section */}
      <section className={`${styles.section} ${styles.servicesSection}`}>
        <div className="container">
          <SectionHeader
            label="What We Do"
            title="Automation That Thinks"
            description="We don't just automate tasks — we build intelligent systems that learn, adapt, and drive measurable business outcomes."
          />
          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <ScrollAnimation key={index} direction="up" delay={index * 100}>
                <div className={styles.serviceCard}>
                  <div className={styles.serviceIcon}>
                    <i className={service.icon}></i>
                  </div>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDesc}>{service.description}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Case Studies Section */}
      <CaseStudies />

      {/* Process Section */}
      <section className={styles.section}>
        <div className="container">
          <SectionHeader
            label="Our Process"
            title="From Chaos to Autonomy"
            description="A proven methodology that transforms complex business challenges into streamlined, automated solutions."
          />
          <div className={styles.processGrid}>
            {process.map((item, index) => (
              <ScrollAnimation key={index} direction={index % 2 === 0 ? 'left' : 'right'} delay={index * 150}>
                <div className={styles.processCard}>
                  <span className={styles.processStep}>{item.step}</span>
                  <h3 className={styles.processTitle}>{item.title}</h3>
                  <p className={styles.processDesc}>{item.description}</p>
                  {index < process.length - 1 && (
                    <div className={styles.processConnector}>
                      <i className="fas fa-chevron-right"></i>
                    </div>
                  )}
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Content Sections */}
      <section className={`${styles.section} ${styles.altSection}`}>
        <div className="container">
          <div className={styles.altRow}>
            <ScrollAnimation direction="left">
              <div className={styles.infographicWrapper}>
                <AIComparisonInfographic />
              </div>
            </ScrollAnimation>
            <ScrollAnimation direction="right">
              <div className={styles.altContent}>
                <span className={styles.altLabel}>Strategic Paradigm Shift</span>
                <h2 className={styles.altTitle}>Tool Execution vs. Outcome Delivery</h2>
                <p className={styles.altDesc}>
                  The fundamental difference between these two approaches lies in their deliverables: traditional software provides a tool that humans must manually use to execute a process, whereas AI automation acts as a self-contained, probabilistic system architected to drive a specific business outcome.
                </p>
                <ul className={styles.altFeatures}>
                  <li><i className="fas fa-check-circle"></i> <strong>Probabilistic Intelligence:</strong> Understands context, nuance, and intent rather than strict if/then rigid gates.</li>
                  <li><i className="fas fa-check-circle"></i> <strong>Adaptive Self-Healing:</strong> Monitored feedback loops continuously evolve without requiring manual code rewrites.</li>
                  <li><i className="fas fa-check-circle"></i> <strong>Unstructured Data Synthesis:</strong> Natively processes PDFs, free-text emails, and documents.</li>
                  <li><i className="fas fa-check-circle"></i> <strong>Exponential Output:</strong> Maintain flat compute overhead while scaling operational output 10x-100x.</li>
                </ul>
                <div style={{ marginTop: '28px' }}>
                  <Link to="/services" className="btn btn-primary">
                    <span>Explore Autonomous Solutions</span>
                    <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={`${styles.section} ${styles.testimonialsSection}`}>
        <div className="container">
          <SectionHeader
            label="Client Stories"
            title="Trusted by Industry Leaders"
            description="See how forward-thinking companies are leveraging our AI automation to achieve extraordinary results."
          />
          <Carousel items={testimonials} />
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className="container">
          <ScrollAnimation direction="up">
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>Ready to Automate Your Future?</h2>
              <p className={styles.ctaDesc}>
                Join 150+ companies that have transformed their operations with intelligent automation. Let's build something extraordinary together.
              </p>
              <div className={styles.ctaButtons}>
                <Link to="/contact" className={styles.ctaPrimary}>
                  <span>Schedule a Consultation</span>
                  <i className="fas fa-arrow-right"></i>
                </Link>
                <Link to="/pricing" className={styles.ctaSecondary}>
                  View Pricing
                </Link>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </div>
  );
};

export default Home;

