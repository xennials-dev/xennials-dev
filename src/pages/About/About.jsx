import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import ScrollAnimation from '../../components/ScrollAnimation/ScrollAnimation';
import StatsSection from '../../components/StatsSection/StatsSection';
import ValueInfographic from '../../components/ValueInfographic/ValueInfographic';
import styles from './About.module.css';

const About = () => {
  const team = [
    {
      name: 'Clone Agent Alpha',
      role: 'Autonomous AI Strategy Clone',
      discipline: 'Neural Persona of Terrence Fisher • Enterprise Modernization',
      mindset: 'Strategic Autonomy & Zero Cloud Lock-In',
      mindsetIcon: 'fas fa-chess-king',
      image: '/assets/images/leader_strategy.png',
      bio: 'Autonomous strategic clone of Terrence Fisher specialized in enterprise systems decomposition, legacy ERP migration to open-source pipelines, and boardroom capital efficiency.',
      quote: '"I am cloned from Terrence\'s strategic blueprints to evaluate enterprise leverage and execute institutional transformation on private local servers."',
      mindsetDescription: 'Trained to eliminate cloud vendor lock-in and software bloat through open-source multi-agent systems that run on your local infrastructure.',
      abilities: [
        'Local Swarm Topology & Systemic Workflow Decomposition',
        'Legacy ERP & Database Migration to Open-Source Pipelines',
        'Continuous Policy Compliance & Air-Gapped Governance',
        'Cost Reduction Modeling: Eliminating Big Tech SaaS Fees'
      ],
      stack: ['Open-Source LLMs', 'Hermes Swarm Core', 'Local Linux Servers', 'Zero Cloud Egress', 'Private VPCs'],
      social: { github: 'https://github.com/xennials-dev', linkedin: '#', twitter: '#' }
    },
    {
      name: 'Terrence Fisher',
      role: 'Founder, Lead Architect & Human-in-the-Loop',
      discipline: 'Human-in-the-Loop (HITL) • Master Systems Engineer',
      mindset: 'Privacy-First, Local-First, Sovereign Engineering',
      mindsetIcon: 'fas fa-user-shield',
      image: '/assets/images/leader_engineering.png',
      bio: 'The human mastermind in the loop. Directs architectural topology, supervises his autonomous clone swarm, and ensures mathematical precision, data privacy, and zero vendor lock-in.',
      quote: '"Big Tech wants your data public in their cloud to charge you forever. We give you open-source autonomous agents running on your own server—total privacy, zero recurring fees."',
      mindsetDescription: 'Every autonomous system must be anchored by human-in-the-loop governance, executed on private local servers with open-source tools, and completely free of recurring subscription tax.',
      abilities: [
        'Master Human-in-the-Loop Supervision & Agent Calibration',
        'Open-Source Model Quantization & Local Cluster Optimization (vLLM)',
        'Private Bare-Metal Server & Linux Environment Hardening',
        'Autonomous Workflow Design with Zero Third-Party Data Leakage'
      ],
      stack: ['Human-in-the-Loop Core', 'vLLM Local Server', 'PyTorch & Open-Source LLMs', 'Linux Bare-Metal', 'Zero Recurring Fees'],
      social: { github: 'https://github.com/xennials-dev', linkedin: 'https://linkedin.com', twitter: 'https://twitter.com' }
    },
    {
      name: 'Clone Agent Beta',
      role: 'Autonomous AI Execution Clone',
      discipline: 'Neural Persona of Terrence Fisher • Document & SLA Automation',
      mindset: 'Local-First Execution & Ironclad Privacy Guardrails',
      mindsetIcon: 'fas fa-shield-alt',
      image: '/assets/images/leader_solutions.png',
      bio: 'High-speed execution clone of Terrence Fisher dedicated to sub-second financial OCR, automated ledger reconciliation, and strict HIPAA/SOC2 compliance directly on local hardware.',
      quote: '"I execute Terrence\'s deterministic workflows on your private servers, processing millions of confidential records with zero cloud exposure and zero recurring fees."',
      mindsetDescription: 'Engineered for relentless local execution: extracting, validating, and reconciling enterprise data behind your firewall with provable accuracy and zero token tax.',
      abilities: [
        'High-Volume Local Financial OCR & Document Workflows',
        'Airtight On-Premise SOC2 Type II & HIPAA Compliance',
        'Deterministic Reconciliation & Self-Healing Pipelines',
        'Zero-Latency Batch Processing on Local Hardware'
      ],
      stack: ['Local OCR Engines', 'Air-Gapped Data Pipelines', 'Deterministic Auditing', 'Local PostgreSQL', 'HIPAA/SOC2 Standards'],
      social: { github: 'https://github.com/xennials-dev', linkedin: '#', twitter: '#' }
    },
  ];

  const values = [
    {
      type: 'innovation',
      icon: 'fas fa-server',
      title: 'Local Server Sovereignty',
      description: 'Run 100% on your own local server or private infrastructure. Your data never touches public cloud models or leaves your premises. Complete air-gapped privacy.'
    },
    {
      type: 'partnership',
      icon: 'fas fa-dollar-sign',
      title: 'Zero Recurring Fees',
      description: 'Unlike Big Tech who charges endless per-seat subscriptions, we use open-source enterprise tools so you own your automation outright with no recurring fees.'
    },
    {
      type: 'engineering',
      icon: 'fas fa-user-shield',
      title: 'Human-in-the-Loop',
      description: 'Terrence Fisher anchors every deployment with rigorous human oversight, ensuring autonomous clone agents execute with deterministic accuracy and safety.'
    },
    {
      type: 'impact',
      icon: 'fas fa-code-branch',
      title: 'Open Source Foundation',
      description: 'We build enterprise software using elite open-source runtimes and frameworks, guaranteeing zero vendor lock-in and radically lower total cost of ownership.'
    },
  ];

  const timeline = [
    { year: '2021', title: 'Local-First Inception', description: 'Architected the initial open-source multi-agent prototype running strictly on air-gapped local Linux servers.' },
    { year: '2022', title: 'HITL Swarm Core', description: 'Established the Human-in-the-Loop governance protocol, cloning domain expertise into specialized autonomous agents.' },
    { year: '2023', title: 'Zero Cloud Token Leakage', description: 'Proved complete enterprise OCR and ledger automation with 0 bytes of confidential data leaving on-premise hardware.' },
    { year: '2024', title: 'Autonomous Swarm Matrix', description: 'Deployed multi-clone autonomous swarms across private corporate VPCs, eliminating tens of thousands in monthly SaaS bills.' },
    { year: '2025', title: 'Open-Source Local Parity', description: 'Achieved sub-100ms local inference matching proprietary public cloud APIs at a fraction of the operating cost.' },
    { year: '2026', title: 'Sovereign Enterprise Scale', description: 'Empowering organizations globally with self-contained, open-source AI software owned outright with zero recurring fees.' },
  ];

  return (
    <div className={styles.about}>
      {/* Page Hero */}
      <section className={styles.pageHero}>
        <div className="container">
          <ScrollAnimation direction="up">
            <span className={styles.pageLabel}>Sovereign AI Automation</span>
            <h1 className={styles.pageTitle}>
              Private Intelligence on Your
              <span className={styles.accent}> Local Server</span>
            </h1>
            <p className={styles.pageDesc}>
              Xennials delivers enterprise-grade software built exclusively with open-source tools running on your own local server. Led by Terrence Fisher with Human-in-the-Loop governance and autonomous AI clone agents, we guarantee absolute data privacy, zero recurring fees, and radically lower costs than Big Tech.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Story Section: Centered Photo & HITL Clone Architecture */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.storyCentered}>
            <ScrollAnimation direction="up">
              <div className={styles.storyCenteredHeader}>
                <span className={styles.storyLabel}>Our Genesis & Cognitive Architecture</span>
                <h2 className={styles.storyTitle}>Human-in-the-Loop Governance & Autonomous AI Clones</h2>
                <p className={styles.storyLead}>
                  A revolutionary operating model: 1 human master architect directing specialized AI clone agents—running on 100% open-source software and your local servers for absolute data privacy and zero recurring SaaS subscription fees.
                </p>
              </div>
            </ScrollAnimation>

            {/* Centered Photo Showcase */}
            <ScrollAnimation direction="up" delay={100}>
              <div className={styles.storyCenteredImageWrapper}>
                <img src="/assets/images/xennials_leadership_trio.png" alt="Terrence Fisher and Autonomous AI Clone Agents" loading="lazy" />
                <div className={styles.storyCenteredCaption}>
                  <span>Terrence Fisher & Autonomous AI Clone Swarm</span>
                  <p>1 Human Architect in the Loop • 2 Specialized AI Clone Agents • 100% Local Sovereign Execution</p>
                </div>
              </div>
            </ScrollAnimation>

            {/* Core Narrative Cards Grid */}
            <div className={styles.storyBodyGrid}>
              <ScrollAnimation direction="left" delay={150}>
                <div className={styles.storyNarrativeCard}>
                  <div className={styles.storyCardHeader}>
                    <div className={styles.storyCardIcon}><i className="fas fa-user-astronaut"></i></div>
                    <h3 className={styles.storyCardTitle}>The Human-in-the-Loop & Clone Paradigm</h3>
                  </div>
                  <p className={styles.storyCardText}>
                    At the center of Xennials stands <strong>Terrence Fisher</strong>, the human anchor, chief architect, and ultimate decision gate. Flanking him in this photo are his <strong>autonomous AI clone agents</strong>—custom neural personas cloned from his operational domain expertise, architectural blueprints, and execution instincts. While Terrence provides executive oversight and architectural governance, his AI clones execute high-velocity strategy, OCR data parsing, and autonomous workflow pipelines 24/7 without cognitive fatigue.
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation direction="right" delay={150}>
                <div className={styles.storyNarrativeCard}>
                  <div className={styles.storyCardHeader}>
                    <div className={styles.storyCardIcon}><i className="fas fa-lock"></i></div>
                    <h3 className={styles.storyCardTitle}>Radical Privacy: Your Data Never Leaves Your Server</h3>
                  </div>
                  <p className={styles.storyCardText}>
                    Privacy is the fundamental divide between Xennials and Big Tech. Traditional tech giants compel you to upload confidential enterprise records into multi-tenant public clouds, using your data to enrich their commercial models while exposing you to security breaches. We reject this entirely: every model, tool, and pipeline we engineer is <strong>100% open source and deployed on your own local server</strong>. Your proprietary trade secrets, financial records, and client records stay completely air-gapped and private on your premises.
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation direction="left" delay={200}>
                <div className={styles.storyNarrativeCard}>
                  <div className={styles.storyCardHeader}>
                    <div className={styles.storyCardIcon}><i className="fas fa-hand-holding-usd"></i></div>
                    <h3 className={styles.storyCardTitle}>Zero Recurring Fees: Radically Cheaper by Design</h3>
                  </div>
                  <p className={styles.storyCardText}>
                    Big Tech companies extract perpetual economic rent through expensive, recurring per-seat subscription licenses that penalize business growth. Because Xennials builds enterprise-grade software using elite open-source runtimes and deploys directly to your own local hardware, <strong>there are zero recurring licensing fees</strong>. You pay for the initial deployment and custom architecture once, and you own the autonomous system, models, and workflows permanently.
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation direction="right" delay={200}>
                <div className={styles.storyNarrativeCard}>
                  <div className={styles.storyCardHeader}>
                    <div className={styles.storyCardIcon}><i className="fas fa-server"></i></div>
                    <h3 className={styles.storyCardTitle}>Enterprise Power on Local Infrastructure</h3>
                  </div>
                  <p className={styles.storyCardText}>
                    We prove that local, open-source execution is not a compromise—it is a massive technological advantage. By optimizing high-performance open-weights models (via vLLM, PyTorch, and local Linux clusters), our autonomous swarms deliver sub-100ms inference, deterministic output precision, and 99.9% uptime while eliminating external API rate limits, third-party outages, and unexpected cloud token billing spikes.
                  </p>
                </div>
              </ScrollAnimation>
            </div>

            {/* Privacy & Cost Comparison Banner */}
            <ScrollAnimation direction="up" delay={250}>
              <div className={styles.privacyDifferentiatorBanner}>
                <div className={styles.privacyBannerContent}>
                  <h4><i className="fas fa-shield-virus"></i> Why Xennials Beats Big Tech on Privacy & Cost</h4>
                  <p>
                    Big Tech wants to host your data in their public cloud and bill you every single month forever. Xennials builds enterprise software using open-source tools running on your local server. You own the code, the models, and your data forever.
                  </p>
                </div>
                <div className={styles.privacyMetricsRow}>
                  <div className={styles.privacyMetricItem}>
                    <span className={styles.privacyMetricNum}>$0</span>
                    <span className={styles.privacyMetricLabel}>Recurring SaaS Fees</span>
                  </div>
                  <div className={styles.privacyMetricItem}>
                    <span className={styles.privacyMetricNum}>100%</span>
                    <span className={styles.privacyMetricLabel}>On-Premise Privacy</span>
                  </div>
                  <div className={styles.privacyMetricItem}>
                    <span className={styles.privacyMetricNum}>0 Bytes</span>
                    <span className={styles.privacyMetricLabel}>Cloud Egress Leakage</span>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={`${styles.section} ${styles.valuesSection}`}>
        <div className="container">
          <SectionHeader
            label="Our Core Principles"
            title="What Drives Us"
            description="The foundational tenets that govern every autonomous system we build and deploy."
          />
          <div className={styles.valuesGrid}>
            {values.map((value, index) => (
              <ScrollAnimation key={index} direction="up" delay={index * 100}>
                <div className={styles.valueCard}>
                  <div className={styles.valueIcon}>
                    <i className={value.icon}></i>
                  </div>
                  <h3 className={styles.valueTitle}>{value.title}</h3>
                  <p className={styles.valueDesc}>{value.description}</p>
                  <ValueInfographic type={value.type} />
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Timeline */}
      <section className={styles.section}>
        <div className="container">
          <SectionHeader
            label="Our Journey"
            title="Milestones That Matter"
            description="Key architectural breakthroughs in open-source, local-server autonomous intelligence."
          />
          <div className={styles.timeline}>
            {timeline.map((item, index) => (
              <ScrollAnimation key={index} direction={index % 2 === 0 ? 'left' : 'right'} delay={index * 100}>
                <div className={styles.timelineItem}>
                  <div className={styles.timelineDot}></div>
                  <div className={styles.timelineContent}>
                    <span className={styles.timelineYear}>{item.year}</span>
                    <h3 className={styles.timelineTitle}>{item.title}</h3>
                    <p className={styles.timelineDesc}>{item.description}</p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Team: Terrence Fisher & Autonomous Clones */}
      <section className={`${styles.section} ${styles.teamSection}`}>
        <div className="container">
          <SectionHeader
            label="Autonomous Swarm & Human Governance"
            title="The Minds Behind the Machines"
            description="Meet Terrence Fisher and his autonomous AI clone swarms. Hover over any profile to inspect their distinct abilities, mindsets, and open-source stacks."
          />

          {/* Leadership Spotlight Banner */}
          <ScrollAnimation direction="up">
            <div className={styles.leadershipBanner}>
              <div className={styles.bannerImageWrapper}>
                <img src="/assets/images/xennials_leadership_trio.png" alt="Terrence Fisher and Autonomous AI Clone Swarm" loading="lazy" />
              </div>
              <div className={styles.bannerContent}>
                <span className={styles.bannerTag}>
                  <i className="fas fa-crown"></i> Human-in-the-Loop & Autonomous Swarms
                </span>
                <h3 className={styles.bannerTitle}>1 Human Architect. 2 Autonomous Clones. Zero Recurring Fees.</h3>
                <p className={styles.bannerText}>
                  By cloning deep engineering and operational expertise into autonomous neural agents, Terrence Fisher delivers the speed of AI with the rigorous judgment of human governance—executed entirely on your private local servers.
                </p>
                <div className={styles.bannerPills}>
                  <span className={styles.bannerPill}><i className="fas fa-server"></i> 100% Local Server Execution</span>
                  <span className={styles.bannerPill}><i className="fas fa-lock"></i> Air-Gapped Data Privacy</span>
                  <span className={styles.bannerPill}><i className="fas fa-hand-holding-usd"></i> $0 Recurring License Fees</span>
                  <span className={styles.bannerPill}><i className="fas fa-code-branch"></i> 100% Open-Source Tools</span>
                </div>
              </div>
            </div>
          </ScrollAnimation>

          {/* 3 Leader / Clone Cards Grid */}
          <div className={styles.teamGrid}>
            {team.map((member, index) => (
              <ScrollAnimation key={index} direction="up" delay={index * 150}>
                <div className={styles.teamCardWrapper}>
                  <div className={styles.teamCardInner}>
                    {/* Front Face */}
                    <div className={styles.teamCardFront}>
                      <div className={styles.teamImage}>
                        <img src={member.image} alt={member.name} loading="lazy" />
                      </div>
                      <div className={styles.teamInfo}>
                        <div className={styles.teamHeaderRow}>
                          <h3 className={styles.teamName}>{member.name}</h3>
                        </div>
                        <span className={styles.teamRole}>{member.role}</span>
                        <div className={styles.mindsetBadge}>
                          <i className={member.mindsetIcon}></i>
                          <span>{member.mindset}</span>
                        </div>
                        <p className={styles.teamBio}>{member.bio}</p>
                        <span className={styles.hoverHint}>
                          <span>Hover to Inspect Mindset & Abilities</span>
                          <i className="fas fa-sync-alt"></i>
                        </span>
                      </div>
                    </div>

                    {/* Back Face */}
                    <div className={styles.teamCardBack}>
                      <div className={styles.backQuote}>
                        <span className={styles.quoteText}>{member.quote}</span>
                      </div>

                      <div className={styles.backSection}>
                        <span className={styles.backSectionLabel}>
                          <i className="fas fa-brain"></i> Platform Mindset
                        </span>
                        <p className={styles.mindsetDesc}>{member.mindsetDescription}</p>
                      </div>

                      <div className={styles.backSection}>
                        <span className={styles.backSectionLabel}>
                          <i className="fas fa-bolt"></i> Core Platform Abilities
                        </span>
                        <ul className={styles.abilitiesList}>
                          {member.abilities.map((ability, i) => (
                            <li key={i}><i className="fas fa-check-circle"></i> {ability}</li>
                          ))}
                        </ul>
                      </div>

                      <div className={styles.stackBlock}>
                        <span className={styles.stackLabel}>Architectural Stack:</span>
                        <div className={styles.stackTags}>
                          {member.stack.map((st, i) => (
                            <span key={i} className={styles.stackTag}>{st}</span>
                          ))}
                        </div>
                      </div>

                      <div className={styles.socialRow}>
                        <a href={member.social.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                          <i className="fab fa-github"></i>
                        </a>
                        <a href={member.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                          <i className="fab fa-linkedin"></i>
                        </a>
                        <a href={member.social.twitter} target="_blank" rel="noreferrer" aria-label="Twitter">
                          <i className="fab fa-twitter"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <ScrollAnimation direction="up">
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>Deploy Open-Source Intelligence On Your Server</h2>
              <p className={styles.ctaDesc}>
                Stop paying recurring monthly fees to Big Tech. Schedule a discovery session with Terrence Fisher to architect your private, local-server automation pipeline.
              </p>
              <Link to="/contact" className={styles.ctaButton}>
                <span>Schedule Local Server Consultation</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
};

export default About;
