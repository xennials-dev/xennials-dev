import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import ScrollAnimation from '../../components/ScrollAnimation/ScrollAnimation';
import StatsSection from '../../components/StatsSection/StatsSection';
import styles from './About.module.css';

const About = () => {
  const team = [
    {
      name: 'Dr. Alex Mercer',
      role: 'CEO & Founder',
      image: 'https://picsum.photos/300/300?random=30',
      bio: 'Former ML lead at Google Brain. 15+ years in AI research.',
      quote: '"Automation isn\'t about replacing humans; it\'s about unlocking human creativity."',
      stack: ['Python', 'PyTorch', 'Gemini 1.5', 'Agent Swarms'],
      social: { github: '#', linkedin: '#', twitter: '#' }
    },
    {
      name: 'Priya Sharma',
      role: 'CTO & Co-Founder',
      image: 'https://picsum.photos/300/300?random=31',
      bio: 'Ex-Meta engineer. Built automation systems serving 2B+ users.',
      quote: '"Zero-latency infrastructure is the foundation of trustworthy enterprise AI."',
      stack: ['CUDA', 'LangChain', 'FastAPI', 'Rust'],
      social: { github: '#', linkedin: '#', twitter: '#' }
    },
    {
      name: 'Dr. David Kim',
      role: 'Head of AI Research',
      image: 'https://picsum.photos/300/300?random=32',
      bio: 'PhD in CS from Stanford. Author of 40+ AI model publications.',
      quote: '"Fine-tuning specialized smaller models yields 10x higher precision than brute force."',
      stack: ['Llama 3', 'QLoRA', 'vLLM', 'Vector DBs'],
      social: { github: '#', linkedin: '#', twitter: '#' }
    },
    {
      name: 'Rachel Torres',
      role: 'VP of Engineering',
      image: 'https://picsum.photos/300/300?random=33',
      bio: 'Scaled engineering teams from 5 to 200+ at two tech unicorns.',
      quote: '"Resilient systems are measured by their fault tolerance and SLA guarantees."',
      stack: ['Kubernetes', 'Go', 'Kafka', 'PostgreSQL'],
      social: { github: '#', linkedin: '#', twitter: '#' }
    },
    {
      name: 'Omar Hassan',
      role: 'Head of Product Design',
      image: 'https://picsum.photos/300/300?random=34',
      bio: 'Award-winning UX designer. Previously at Apple and Figma.',
      quote: '"Complex multi-agent workflows should feel invisible and effortless to the user."',
      stack: ['Figma', 'CSS Modules', 'React', 'WebGL'],
      social: { github: '#', linkedin: '#', twitter: '#' }
    },
    {
      name: 'Lisa Chang',
      role: 'Head of Enterprise Sales',
      image: 'https://picsum.photos/300/300?random=35',
      bio: 'Closed $50M+ in enterprise deals. Forbes 30 Under 30.',
      quote: '"True enterprise partnership starts with measurable operational ROI from day 1."',
      stack: ['Salesforce API', 'SOC2 Compliance', 'SLA Engineering'],
      social: { github: '#', linkedin: '#', twitter: '#' }
    },
  ];

  const values = [
    { icon: 'fas fa-lightbulb', title: 'Innovation First', description: 'We push boundaries and challenge conventional approaches to solve problems that others consider impossible.' },
    { icon: 'fas fa-handshake', title: 'Client Partnership', description: 'We don\'t just deliver projects — we become strategic partners invested in your long-term success.' },
    { icon: 'fas fa-cogs', title: 'Engineering Excellence', description: 'Every solution we build is production-grade, scalable, and maintainable. No shortcuts, no technical debt.' },
    { icon: 'fas fa-globe', title: 'Global Impact', description: 'We measure success by the tangible impact our automation creates for businesses and their communities.' },
  ];

  const timeline = [
    { year: '2019', title: 'Founded', description: 'Started with a vision to democratize AI automation for businesses of all sizes.' },
    { year: '2020', title: 'First Enterprise Client', description: 'Landed our first Fortune 500 client and proved the value of AI-driven automation.' },
    { year: '2021', title: 'Series A Funding', description: 'Raised $12M to expand our team and develop proprietary AI models.' },
    { year: '2022', title: '100 Clients', description: 'Crossed the 100-client milestone with a 98% retention rate.' },
    { year: '2023', title: 'Global Expansion', description: 'Opened offices in London and Singapore to serve clients worldwide.' },
    { year: '2024', title: 'Platform Launch', description: 'Launched our self-serve automation platform, making AI accessible to everyone.' },
  ];

  return (
    <div className={styles.about}>
      {/* Page Hero */}
      <section className={styles.pageHero}>
        <div className="container">
          <ScrollAnimation direction="up">
            <span className={styles.pageLabel}>About Us</span>
            <h1 className={styles.pageTitle}>
              Building the Future of
              <span className={styles.accent}> Work</span>
            </h1>
            <p className={styles.pageDesc}>
              We're a team of engineers, researchers, and strategists on a mission to make intelligent automation accessible to every business on the planet.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Story Section */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.storyGrid}>
            <ScrollAnimation direction="left">
              <div className={styles.storyImage}>
                <img src="https://picsum.photos/600/500?random=40" alt="Our Story" loading="lazy" />
              </div>
            </ScrollAnimation>
            <ScrollAnimation direction="right">
              <div className={styles.storyContent}>
                <span className={styles.storyLabel}>Our Story</span>
                <h2 className={styles.storyTitle}>From Research Lab to Global Agency</h2>
                <p className={styles.storyText}>
                  Xennials was born in 2019 from a simple observation: businesses were drowning in repetitive tasks while AI technology sat unused in research papers. We saw the gap between what was possible and what was deployed.
                </p>
                <p className={styles.storyText}>
                  Our founding team — veterans from Google, Meta, and leading AI research labs — decided to bridge that gap. We started by building custom automation solutions for enterprises, learning firsthand what businesses actually need.
                </p>
                <p className={styles.storyText}>
                  Today, we've deployed over 500 automation systems across 30+ industries, saving our clients millions of hours and billions of dollars. But we're just getting started.
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={`${styles.section} ${styles.valuesSection}`}>
        <div className="container">
          <SectionHeader
            label="Our Values"
            title="What Drives Us"
            description="The principles that guide every decision we make and every solution we build."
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
            description="Key moments that shaped who we are today."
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

      {/* Team */}
      <section className={`${styles.section} ${styles.teamSection}`}>
        <div className="container">
          <SectionHeader
            label="Our Team"
            title="The Minds Behind the Machines"
            description="Hover over team cards to inspect tech stack expertise, personal quotes, and profile links."
          />
          <div className={styles.teamGrid}>
            {team.map((member, index) => (
              <ScrollAnimation key={index} direction="up" delay={index * 100}>
                <div className={styles.teamCardWrapper}>
                  <div className={styles.teamCardInner}>
                    {/* Front Face */}
                    <div className={styles.teamCardFront}>
                      <div className={styles.teamImage}>
                        <img src={member.image} alt={member.name} loading="lazy" />
                      </div>
                      <div className={styles.teamInfo}>
                        <h3 className={styles.teamName}>{member.name}</h3>
                        <span className={styles.teamRole}>{member.role}</span>
                        <p className={styles.teamBio}>{member.bio}</p>
                        <span className={styles.hoverHint}>Hover to Flip Card <i className="fas fa-sync-alt"></i></span>
                      </div>
                    </div>

                    {/* Back Face */}
                    <div className={styles.teamCardBack}>
                      <span className={styles.quoteText}>{member.quote}</span>
                      <div className={styles.stackBlock}>
                        <span className={styles.stackLabel}>Primary Tech Stack:</span>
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
              <h2 className={styles.ctaTitle}>Want to Join Our Team?</h2>
              <p className={styles.ctaDesc}>
                We're always looking for exceptional talent. If you're passionate about AI and automation, we'd love to hear from you.
              </p>
              <Link to="/contact" className={styles.ctaButton}>
                <span>Get in Touch</span>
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

