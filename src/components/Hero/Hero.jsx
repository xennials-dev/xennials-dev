import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

const Hero = ({ title, subtitle, description, ctaText, ctaLink, secondaryCtaText, secondaryCtaLink }) => {
  const [loaded, setLoaded] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Attempt to play video (handles autoplay policies)
  useEffect(() => {
    if (videoRef.current && !videoFailed) {
      videoRef.current.play().catch(() => {
        // Autoplay blocked — poster image will show
      });
    }
  }, [videoFailed]);

  return (
    <section className={styles.hero}>
      <div className={styles.videoBg}>
        {!videoFailed ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/images/xennials_tech_commercial_poster.jpg"
            onError={() => setVideoFailed(true)}
            aria-hidden="true"
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-futuristic-devices-99786-large.mp4"
              type="video/mp4"
            />
          </video>
        ) : (
          <div className={styles.fallbackBg} aria-hidden="true" />
        )}
        <div className={styles.overlay}></div>
        <div className={styles.gridOverlay}></div>
      </div>

      <div className={`${styles.content} ${loaded ? styles.visible : ''}`}>
        <div className={styles.badge}>
          <span className={styles.badgeDot}></span>
          <span className={styles.badgeText}>AI-POWERED SOLUTIONS</span>
        </div>
        <h1 className={styles.title}>
          {title || 'Automate Everything.'}
          <br />
          <span className={styles.titleAccent}>
            {subtitle || 'Scale Without Limits.'}
          </span>
        </h1>
        <p className={styles.description}>
          {description || 'We architect intelligent automation systems that eliminate repetitive tasks, optimize workflows, and unlock exponential growth for forward-thinking businesses.'}
        </p>
        <div className={styles.ctaGroup}>
          <Link to={ctaLink || '/contact'} className={styles.ctaPrimary}>
            <span>{ctaText || 'Start Automating'}</span>
            <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </Link>
          <Link to={secondaryCtaLink || '/services'} className={styles.ctaSecondary}>
            <span>{secondaryCtaText || 'Explore Services'}</span>
          </Link>
        </div>
        <div className={styles.metrics}>
          <div className={styles.metric}>
            <span className={styles.metricValue}>500+</span>
            <span className={styles.metricLabel}>Automations Deployed</span>
          </div>
          <div className={styles.metricDivider} aria-hidden="true"></div>
          <div className={styles.metric}>
            <span className={styles.metricValue}>98%</span>
            <span className={styles.metricLabel}>Client Retention</span>
          </div>
          <div className={styles.metricDivider} aria-hidden="true"></div>
          <div className={styles.metric}>
            <span className={styles.metricValue}>10x</span>
            <span className={styles.metricLabel}>Avg. ROI Increase</span>
          </div>
        </div>
      </div>

      <div className={styles.scrollIndicator} aria-hidden="true">
        <div className={styles.scrollLine}></div>
        <span className={styles.scrollText}>SCROLL</span>
      </div>
    </section>
  );
};

export default Hero;
