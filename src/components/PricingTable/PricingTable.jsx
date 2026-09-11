import React, { useState } from 'react';
import styles from './PricingTable.module.css';

const PricingTable = ({ onOpenOnboarding }) => {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter Swarm',
      description: 'Essential AI agent automation for scaling teams and core workflows',
      monthlyPrice: 2499,
      annualPrice: 1999,
      features: [
        'Up to 5 autonomous AI agent swarms',
        '10,000 monthly execution runs',
        'Vision OCR & Document Parser',
        'Standard RAG Vector DB Search',
        'Slack & Webhook Integrations',
        'Email & Community SLA Support',
      ],
      highlighted: false,
      cta: 'Start Free Trial',
    },
    {
      name: 'Professional Swarm',
      description: 'Advanced custom models, high-volume execution, and dedicated infrastructure',
      monthlyPrice: 5999,
      annualPrice: 4799,
      features: [
        'Up to 25 autonomous AI agent swarms',
        '100,000 monthly execution runs',
        'Custom LLM Fine-Tuning (Llama 3/Gemini)',
        'Dedicated Private GPU VPC',
        'Advanced Process Mining Analytics',
        'Custom ERP & Salesforce API Connectors',
        '24/7 Priority SLA & Dedicated Architect',
      ],
      highlighted: true,
      cta: 'Get Started Now',
    },
    {
      name: 'Enterprise Swarm',
      description: 'Custom multi-region cluster deployment with SOC2 & HIPAA compliance',
      monthlyPrice: null,
      annualPrice: null,
      features: [
        'Unlimited AI agent swarms',
        '1,000,000+ monthly execution runs',
        'Custom proprietary model training',
        'On-premise / Hybrid VPC deployment',
        'SOC2 Type II & HIPAA Compliance',
        '99.99% Uptime Guarantee SLA',
        'White-glove onboarding & 24/7 Hotline',
      ],
      highlighted: false,
      cta: 'Contact Enterprise Sales',
    },
  ];

  return (
    <div className={styles.pricing}>
      <div className={styles.toggle}>
        <span className={!annual ? styles.toggleActive : ''}>Monthly Billing</span>
        <button
          className={`${styles.switch} ${annual ? styles.switchOn : ''}`}
          onClick={() => setAnnual(!annual)}
          aria-label="Toggle billing period"
        >
          <span className={styles.switchThumb}></span>
        </button>
        <span className={annual ? styles.toggleActive : ''}>
          Annual Billing <span className={styles.save}>Save 20%</span>
        </span>
      </div>

      <div className={styles.grid}>
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`${styles.card} ${plan.highlighted ? styles.highlighted : ''}`}
          >
            {plan.highlighted && (
              <div className={styles.badge}>Most Popular</div>
            )}
            <div className={styles.cardHeader}>
              <h3 className={styles.planName}>{plan.name}</h3>
              <p className={styles.planDesc}>{plan.description}</p>
            </div>
            <div className={styles.price}>
              {plan.monthlyPrice ? (
                <>
                  <span className={styles.amount}>
                    ${(annual ? plan.annualPrice : plan.monthlyPrice).toLocaleString()}
                  </span>
                  <span className={styles.period}>/month</span>
                </>
              ) : (
                <span className={styles.custom}>Custom</span>
              )}
            </div>
            <ul className={styles.features}>
              {plan.features.map((feature, i) => (
                <li key={i} className={styles.feature}>
                  <i className="fas fa-check"></i>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => onOpenOnboarding ? onOpenOnboarding(plan.name) : null}
              className={`${styles.cta} ${plan.highlighted ? styles.ctaPrimary : styles.ctaSecondary}`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingTable;

