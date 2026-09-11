import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import ScrollAnimation from '../../components/ScrollAnimation/ScrollAnimation';
import Accordion from '../../components/Accordion/Accordion';
import styles from './FAQ.module.css';

const FAQ = () => {
  const categories = [
    {
      title: 'Getting Started',
      icon: 'fas fa-rocket',
      items: [
        { question: 'How do I get started with Xennials?', answer: 'Simply schedule a free consultation call with our team. We\'ll discuss your business challenges, identify automation opportunities, and propose a tailored solution. From there, we handle everything — from design to deployment.' },
        { question: 'How long does implementation take?', answer: 'Typical implementations range from 2-8 weeks depending on complexity. Simple workflow automations can be deployed in days, while enterprise-wide transformations may take 2-3 months. We always provide a detailed timeline upfront.' },
        { question: 'Do I need technical expertise to use your solutions?', answer: 'Not at all. Our solutions are designed for business users. We provide intuitive dashboards, comprehensive training, and ongoing support. Your team will be fully autonomous within the first week.' },
        { question: 'Can I start with a small pilot project?', answer: 'Absolutely! We recommend starting with a focused pilot to demonstrate value quickly. Most clients see ROI within the first 30 days of their pilot, which then scales to broader implementation.' },
      ],
    },
    {
      title: 'Technology & Integration',
      icon: 'fas fa-cogs',
      items: [
        { question: 'What systems can you integrate with?', answer: 'We integrate with virtually any system — Salesforce, SAP, HubSpot, Slack, custom databases, legacy systems, and more. If it has an API, we can connect it. If it doesn\'t, we have creative solutions for that too.' },
        { question: 'Is my data secure?', answer: 'Security is foundational to everything we build. We\'re SOC 2 Type II certified, use end-to-end encryption, implement role-based access controls, and undergo regular third-party security audits. Your data never leaves your control.' },
        { question: 'Can your AI models work with our existing data?', answer: 'Yes. We specialize in building models that leverage your proprietary data. We handle data cleaning, feature engineering, and model training to ensure your AI systems are tailored to your specific context and needs.' },
        { question: 'What happens if an automation fails?', answer: 'Our systems include comprehensive error handling, automatic retries, and fallback mechanisms. You\'ll receive instant alerts if anything needs attention, and our 24/7 support team is always available to help.' },
      ],
    },
    {
      title: 'Pricing & Billing',
      icon: 'fas fa-credit-card',
      items: [
        { question: 'What are your pricing models?', answer: 'We offer three tiers: Starter ($499/mo), Professional ($1,299/mo), and Enterprise (custom). Annual billing saves 20%. All plans include a 14-day free trial with no credit card required.' },
        { question: 'Are there any hidden fees?', answer: 'No. What you see is what you pay. There are no setup fees, no hidden charges, and no surprise costs. The only variable is automation run overages, which are clearly priced and communicated in advance.' },
        { question: 'Can I cancel anytime?', answer: 'Yes, all our plans are month-to-month with no long-term contracts. You can cancel at any time. We believe in earning your business every month through results, not lock-in.' },
        { question: 'Do you offer refunds?', answer: 'We offer a 30-day money-back guarantee on all plans. If you\'re not satisfied with our service within the first 30 days, we\'ll refund your payment in full — no questions asked.' },
      ],
    },
    {
      title: 'Support & Maintenance',
      icon: 'fas fa-headset',
      items: [
        { question: 'What kind of support do you provide?', answer: 'Starter plans include email support (24-hour response). Professional plans get 24/7 priority support with 1-hour response. Enterprise clients receive a dedicated account manager and direct Slack channel access.' },
        { question: 'Do you provide training for our team?', answer: 'Yes, comprehensive training is included with every plan. We offer live workshops, video tutorials, documentation, and ongoing office hours. Your team will be confident and self-sufficient.' },
        { question: 'How do you handle updates and maintenance?', answer: 'We handle all system updates, security patches, and performance optimizations automatically. You\'ll never need to worry about maintenance — our systems are designed for zero-downtime updates.' },
        { question: 'What\'s your uptime guarantee?', answer: 'Professional plans include a 99.9% uptime SLA. Enterprise plans guarantee 99.99% uptime with financial penalties if we fail to meet it. Our actual uptime over the past 12 months has been 99.97%.' },
      ],
    },
  ];

  return (
    <div className={styles.faq}>
      {/* Page Hero */}
      <section className={styles.pageHero}>
        <div className="container">
          <ScrollAnimation direction="up">
            <span className={styles.pageLabel}>FAQ</span>
            <h1 className={styles.pageTitle}>
              Frequently Asked
              <span className={styles.accent}> Questions</span>
            </h1>
            <p className={styles.pageDesc}>
              Everything you need to know about our AI automation services. Can't find what you're looking for? Contact our team.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className={styles.section}>
        <div className="container">
          {categories.map((category, catIndex) => (
            <div key={catIndex} className={styles.category}>
              <ScrollAnimation direction="up">
                <div className={styles.categoryHeader}>
                  <div className={styles.categoryIcon}>
                    <i className={category.icon}></i>
                  </div>
                  <h2 className={styles.categoryTitle}>{category.title}</h2>
                </div>
              </ScrollAnimation>
              <ScrollAnimation direction="up" delay={100}>
                <Accordion items={category.items} />
              </ScrollAnimation>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <ScrollAnimation direction="up">
            <div className={styles.ctaContent}>
              <div className={styles.ctaIcon}>
                <i className="fas fa-comments"></i>
              </div>
              <h2 className={styles.ctaTitle}>Still Have Questions?</h2>
              <p className={styles.ctaDesc}>
                Our team is here to help. Reach out and we'll get back to you within 2 hours during business hours.
              </p>
              <Link to="/contact" className={styles.ctaButton}>
                <span>Contact Support</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
