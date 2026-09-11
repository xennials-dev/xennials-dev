import React, { useState } from 'react';
import styles from './CaseStudies.module.css';

const CASE_STUDIES = [
  {
    id: 'fintech-bank',
    title: 'Autonomous Compliance & OCR Reconciliation Swarm',
    client: 'Apex Global Financial',
    category: 'FinTech & Banking',
    icon: 'fas fa-university',
    metrics: [
      { label: 'Annual Cost Savings', value: '$3.8M' },
      { label: 'Processing Speed', value: '18x Faster' },
      { label: 'Accuracy Score', value: '99.94%' }
    ],
    summary: 'Automated 120,000 monthly loan applications and financial compliance checks using fine-tuned vision models and autonomous agent swarms.',
    challenge: 'Apex Financial manually reviewed high-volume commercial loan documentation and KYC filings, causing 4-day delays and $4.2M in annual operational overhead.',
    solution: 'Xennials deployed a multi-agent swarm using Vision-OCR models for instant document validation, cross-referencing Sanctions databases in under 400 milliseconds.',
    architecture: ['Vision OCR Ingestion', 'Sanctions Vector DB', 'Autonomous Risk Scoring Agent', 'Core Banking API Webhook'],
    quote: '"Xennials transformed our loan approval lifecycle from 4 days to under 3 minutes without sacrificing a single risk guardrail."',
    author: 'Elena Rostova, Chief Technology Officer'
  },
  {
    id: 'healthcare-ehr',
    title: 'HIPAA-Compliant Patient Data Pipeline & Triage',
    client: 'St. Jude Health Network',
    category: 'Healthcare & MedTech',
    icon: 'fas fa-notes-medical',
    metrics: [
      { label: 'Patient Triage Speed', value: '-82% Wait Time' },
      { label: 'HIPAA Accuracy', value: '100% Compliant' },
      { label: 'Monthly Records', value: '450,000+' }
    ],
    summary: 'Seamless integration of multi-modal patient intake records with automated EHR extraction and priority triage agent routing.',
    challenge: 'Hospital triage teams spent up to 35% of shift time re-keying paper intake forms and unstructured medical histories into legacy EHR systems.',
    solution: 'Implemented zero-retention HIPAA-compliant LLM pipelines that extract diagnoses, allergies, and insurance claims into HL7/FHIR formats automatically.',
    architecture: ['Zero-Retention Ingestion', 'BioBERT LLM Fine-tune', 'FHIR API Adapter', 'Emergency Care Queue'],
    quote: '"Our clinical staff reclaimed over 2,000 hours per month to focus entirely on patient care rather than manual administrative data entry."',
    author: 'Dr. Marcus Vance, VP of Health Informatics'
  },
  {
    id: 'ecommerce-support',
    title: 'Autonomous E-Commerce Support Agent Swarm',
    client: 'Veloce Logistics & Retail',
    category: 'E-Commerce & Supply Chain',
    icon: 'fas fa-shopping-cart',
    metrics: [
      { label: 'Ticket Resolution', value: '74% Instant Auto-Resolve' },
      { label: 'CSAT Rating', value: '4.9 / 5.0' },
      { label: 'Peak Volume', value: '25,000 tickets/day' }
    ],
    summary: 'Deployed a multi-agent support swarm handling order tracking, return processing, and dynamic inventory queries across 12 countries.',
    challenge: 'Holiday peak shopping spikes caused 48-hour customer support backlogs and high ticket abandonment during Black Friday sales.',
    solution: 'Constructed real-time RAG agents linked to Shopify & NetSuite APIs that handle refunds, order edits, and international tracking autonomously.',
    architecture: ['Shopify Graph API', 'Sub-second Vector Search', 'Multi-lingual Agent Swarm', 'Stripe Refund Trigger'],
    quote: '"During Black Friday peak, Xennials handled 74% of our 25,000 daily tickets without human intervention while improving CSAT to 4.9/5."',
    author: 'Samantha Lin, Head of Global Customer Operations'
  }
];

const CaseStudies = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCase, setSelectedCase] = useState(null);

  const categories = ['All', 'FinTech & Banking', 'Healthcare & MedTech', 'E-Commerce & Supply Chain'];

  const filteredCases = activeCategory === 'All'
    ? CASE_STUDIES
    : CASE_STUDIES.filter(item => item.category === activeCategory);

  return (
    <section className={styles.caseSection} id="case-studies">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.badge}>
            <i className="fas fa-chart-pie"></i> Enterprise Proof of Value
          </span>
          <h2 className={styles.heading}>Verified Client Case Studies</h2>
          <p className={styles.subheading}>
            Explore how enterprise organizations scale operational velocity and eliminate manual friction with Xennials AI swarms.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className={styles.filterContainer}>
          {categories.map(cat => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.activeFilter : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Case Studies Grid */}
        <div className={styles.grid}>
          {filteredCases.map(item => (
            <div key={item.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.iconBox}>
                  <i className={item.icon}></i>
                </div>
                <span className={styles.categoryBadge}>{item.category}</span>
              </div>

              <h3 className={styles.cardTitle}>{item.title}</h3>
              <div className={styles.clientName}>
                <i className="fas fa-building"></i> {item.client}
              </div>

              <p className={styles.summary}>{item.summary}</p>

              {/* Metrics Grid */}
              <div className={styles.metricsGrid}>
                {item.metrics.map((m, idx) => (
                  <div key={idx} className={styles.metricItem}>
                    <span className={styles.metricVal}>{m.value}</span>
                    <span className={styles.metricLbl}>{m.label}</span>
                  </div>
                ))}
              </div>

              <button
                className={styles.detailBtn}
                onClick={() => setSelectedCase(item)}
              >
                <span>Read Full Case Study & Architecture</span>
                <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Deep-Dive Modal */}
      {selectedCase && (
        <div className={styles.modalOverlay} onClick={() => setSelectedCase(null)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={() => setSelectedCase(null)}>
              <i className="fas fa-times"></i>
            </button>

            <div className={styles.modalHeader}>
              <span className={styles.modalCategory}>{selectedCase.category}</span>
              <h2 className={styles.modalTitle}>{selectedCase.title}</h2>
              <div className={styles.modalClient}>
                <i className="fas fa-building"></i> Client: <strong>{selectedCase.client}</strong>
              </div>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.sectionBlock}>
                <h4><i className="fas fa-exclamation-triangle"></i> The Operational Challenge</h4>
                <p>{selectedCase.challenge}</p>
              </div>

              <div className={styles.sectionBlock}>
                <h4><i className="fas fa-lightbulb"></i> The Xennials AI Solution</h4>
                <p>{selectedCase.solution}</p>
              </div>

              <div className={styles.sectionBlock}>
                <h4><i className="fas fa-sitemap"></i> Deployed Architecture Stack</h4>
                <div className={styles.architectureGrid}>
                  {selectedCase.architecture.map((arch, idx) => (
                    <div key={idx} className={styles.archTag}>
                      <i className="fas fa-microchip"></i> {arch}
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.quoteBlock}>
                <p>{selectedCase.quote}</p>
                <div className={styles.quoteAuthor}>— {selectedCase.author}</div>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <button className={styles.primaryModalBtn} onClick={() => setSelectedCase(null)}>
                Close Case Study
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CaseStudies;
