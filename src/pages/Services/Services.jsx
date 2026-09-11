import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import ScrollAnimation from '../../components/ScrollAnimation/ScrollAnimation';
import WorkflowCatalog from '../../components/WorkflowCatalog/WorkflowCatalog';
import styles from './Services.module.css';

const Services = () => {
  const navigate = useNavigate();

  const handleImportToSandbox = (wf) => {
    // Navigate to home page playground with state
    navigate('/', { state: { importedWorkflow: wf } });
  };

  const services = [
    {
      icon: 'fas fa-robot',
      title: 'Intelligent Workflow Automation',
      description: 'Deploy AI agents that autonomously execute complex business processes. Our systems learn from your workflows, adapt to edge cases, and continuously improve without manual intervention.',
      features: ['Natural language process design', 'Self-healing workflows', 'Adaptive decision trees', 'Multi-step orchestration'],
      image: 'https://picsum.photos/500/350?random=50',
    },
    {
      icon: 'fas fa-brain',
      title: 'Custom AI Model Development',
      description: 'Purpose-built machine learning models trained exclusively on your data. From predictive analytics to computer vision, we develop models that solve your specific challenges with surgical precision.',
      features: ['Transfer learning pipelines', 'Model optimization & compression', 'A/B testing frameworks', 'Continuous retraining systems'],
      image: 'https://picsum.photos/500/350?random=51',
    },
    {
      icon: 'fas fa-project-diagram',
      title: 'Process Mining & Optimization',
      description: 'Uncover hidden bottlenecks and inefficiencies using advanced process discovery algorithms. We map your actual workflows (not just what you think they are) and identify automation opportunities.',
      features: ['Event log analysis', 'Bottleneck identification', 'Compliance checking', 'Simulation & what-if analysis'],
      image: 'https://picsum.photos/500/350?random=52',
    },
    {
      icon: 'fas fa-database',
      title: 'Data Pipeline Engineering',
      description: 'Architect robust, real-time data pipelines that transform raw data into actionable intelligence. Our ETL/ELT systems handle petabytes of data with sub-second latency.',
      features: ['Real-time streaming', 'Data quality monitoring', 'Schema evolution handling', 'Multi-cloud deployment'],
      image: 'https://picsum.photos/500/350?random=53',
    },
    {
      icon: 'fas fa-plug',
      title: 'System Integration & APIs',
      description: 'Connect your entire technology ecosystem with intelligent middleware. We build custom integrations that enable seamless data flow across all your platforms, tools, and services.',
      features: ['RESTful & GraphQL APIs', 'Webhook orchestration', 'Legacy system bridging', 'Real-time sync engines'],
      image: 'https://picsum.photos/500/350?random=54',
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'AI Governance & Compliance',
      description: 'Ensure your AI systems meet regulatory requirements with built-in governance frameworks. We implement explainability, bias detection, and comprehensive audit trails.',
      features: ['Model explainability (XAI)', 'Bias detection & mitigation', 'Regulatory compliance automation', 'Audit trail generation'],
      image: 'https://picsum.photos/500/350?random=55',
    },
  ];

  const technologies = [
    'Python', 'TensorFlow', 'PyTorch', 'OpenAI', 'LangChain',
    'Kubernetes', 'AWS', 'GCP', 'Apache Kafka', 'dbt',
    'Airflow', 'Snowflake', 'Docker', 'Terraform', 'React',
  ];

  return (
    <div className={styles.services}>
      {/* Page Hero */}
      <section className={styles.pageHero}>
        <div className="container">
          <ScrollAnimation direction="up">
            <span className={styles.pageLabel}>Our Services</span>
            <h1 className={styles.pageTitle}>
              End-to-End AI
              <span className={styles.accent}> Automation</span>
            </h1>
            <p className={styles.pageDesc}>
              From strategy to deployment, we provide comprehensive AI automation services that transform how your business operates.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Services List */}
      <section className={styles.section}>
        <div className="container">
          {services.map((service, index) => (
            <ScrollAnimation key={index} direction={index % 2 === 0 ? 'left' : 'right'}>
              <div className={`${styles.serviceRow} ${index % 2 !== 0 ? styles.reverse : ''}`}>
                <div className={styles.serviceImage}>
                  <img src={service.image} alt={service.title} loading="lazy" />
                </div>
                <div className={styles.serviceContent}>
                  <div className={styles.serviceIcon}>
                    <i className={service.icon}></i>
                  </div>
                  <h2 className={styles.serviceTitle}>{service.title}</h2>
                  <p className={styles.serviceDesc}>{service.description}</p>
                  <ul className={styles.serviceFeatures}>
                    {service.features.map((feature, i) => (
                      <li key={i}>
                        <i className="fas fa-check"></i>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </section>

      {/* Workflow Catalog Component */}
      <WorkflowCatalog onImportToSandbox={handleImportToSandbox} />

      {/* Technologies */}
      <section className={`${styles.section} ${styles.techSection}`}>
        <div className="container">
          <SectionHeader
            label="Tech Stack"
            title="Powered by Best-in-Class Technology"
            description="We leverage the most advanced tools and frameworks to build robust, scalable automation systems."
          />
          <ScrollAnimation direction="up">
            <div className={styles.techGrid}>
              {technologies.map((tech, index) => (
                <div key={index} className={styles.techItem}>
                  <span className={styles.techName}>{tech}</span>
                </div>
              ))}
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <ScrollAnimation direction="up">
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>Need a Custom Solution?</h2>
              <p className={styles.ctaDesc}>
                Every business is unique. Let's discuss how we can build a tailored AI automation strategy for your specific needs.
              </p>
              <div className={styles.ctaButtons}>
                <Link to="/contact" className={styles.ctaPrimary}>
                  <span>Schedule a Call</span>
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
    </div>
  );
};

export default Services;

