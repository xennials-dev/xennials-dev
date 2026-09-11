import React, { useState } from 'react';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import ScrollAnimation from '../../components/ScrollAnimation/ScrollAnimation';
import PricingTable from '../../components/PricingTable/PricingTable';
import ROICalculator from '../../components/ROICalculator/ROICalculator';
import OnboardingWizard from '../../components/OnboardingWizard/OnboardingWizard';
import styles from './Pricing.module.css';

const Pricing = () => {
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Professional Swarm');

  const handleOpenOnboarding = (planName) => {
    if (planName) setSelectedPlan(planName);
    setIsOnboardingOpen(true);
  };

  const faqs = [
    { question: 'Can I switch plans at any time?', answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate any differences in billing.' },
    { question: 'Is there a free trial available?', answer: 'Absolutely! We offer a 14-day free trial on our Starter Swarm and Professional Swarm plans. No credit card required to get started.' },
    { question: 'What happens if I exceed my monthly execution runs?', answer: 'We\'ll notify you when you reach 80% of your quota limit. Additional runs are billed at a transparent $0.02 per execution, or you can upgrade for lower volume rates.' },
    { question: 'Do you offer enterprise security reviews?', answer: 'Yes, our Enterprise Swarm plan includes full SOC 2 Type II compliance audits, HIPAA Business Associate Agreements (BAA), and custom penetration test reports.' },
  ];

  return (
    <div className={styles.pricing}>
      {/* Page Hero */}
      <section className={styles.pageHero}>
        <div className="container">
          <ScrollAnimation direction="up">
            <span className={styles.pageLabel}>Enterprise Pricing</span>
            <h1 className={styles.pageTitle}>
              Transparent AI Swarm
              <span className={styles.accent}> Pricing</span>
            </h1>
            <p className={styles.pageDesc}>
              Synchronized plans designed to scale with your execution volume. No hidden fees, guaranteed SLAs, and dedicated GPU infrastructure.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Interactive ROI & Usage Estimator */}
      <section className={styles.section}>
        <div className="container">
          <ScrollAnimation direction="up">
            <ROICalculator onOpenOnboarding={handleOpenOnboarding} />
          </ScrollAnimation>

          {/* Pricing Table */}
          <PricingTable onOpenOnboarding={handleOpenOnboarding} />
        </div>
      </section>

      {/* Synchronized Comparison Table */}
      <section className={`${styles.section} ${styles.comparisonSection}`}>
        <div className="container">
          <SectionHeader
            label="Compare Capabilities"
            title="Detailed Feature Breakdown"
            description="All plans include core agent routing, glassmorphic dashboards, and SSL encryption."
          />
          <ScrollAnimation direction="up">
            <div className={styles.comparisonTable}>
              <div className={styles.comparisonHeader}>
                <div className={styles.comparisonFeature}>Feature</div>
                <div className={styles.comparisonPlan}>Starter Swarm</div>
                <div className={styles.comparisonPlanHighlight}>Professional Swarm</div>
                <div className={styles.comparisonPlan}>Enterprise Swarm</div>
              </div>
              {[
                { feature: 'Autonomous AI Swarms', starter: 'Up to 5', pro: 'Up to 25', enterprise: 'Unlimited' },
                { feature: 'Monthly Execution Runs', starter: '10,000', pro: '100,000', enterprise: '1,000,000+' },
                { feature: 'Vision OCR & Document Parser', starter: 'Standard', pro: 'Advanced LayoutLM', enterprise: 'Custom Model' },
                { feature: 'Custom LLM Fine-Tuning', starter: '—', pro: 'Llama 3 / Gemini', enterprise: 'Proprietary VPC' },
                { feature: 'Dedicated GPU Infrastructure', starter: 'Shared Cloud', pro: 'Dedicated VPC', enterprise: 'Multi-Region VPC' },
                { feature: 'Support SLA', starter: 'Email & Slack', pro: '24/7 Priority SLA', enterprise: 'Dedicated Architect' },
                { feature: 'Compliance Standards', starter: 'Standard SSL', pro: 'SOC 2 Ready', enterprise: 'SOC 2 Type II & HIPAA' },
              ].map((row, index) => (
                <div key={index} className={styles.comparisonRow}>
                  <div className={styles.comparisonFeature}>{row.feature}</div>
                  <div className={styles.comparisonValue}>{row.starter}</div>
                  <div className={`${styles.comparisonValue} ${styles.comparisonValueHighlight}`}>{row.pro}</div>
                  <div className={styles.comparisonValue}>{row.enterprise}</div>
                </div>
              ))}
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.section}>
        <div className="container">
          <SectionHeader
            label="Pricing FAQ"
            title="Common Questions"
            description="Everything you need to know about our pricing and plans."
          />
          <ScrollAnimation direction="up">
            <div className={styles.faqGrid}>
              {faqs.map((faq, index) => (
                <div key={index} className={styles.faqItem}>
                  <h3 className={styles.faqQuestion}>{faq.question}</h3>
                  <p className={styles.faqAnswer}>{faq.answer}</p>
                </div>
              ))}
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Onboarding Wizard Modal */}
      <OnboardingWizard
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        defaultPlan={selectedPlan}
      />
    </div>
  );
};

export default Pricing;

