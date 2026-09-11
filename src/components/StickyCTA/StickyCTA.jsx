import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './StickyCTA.module.css';

const StickyCTA = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`${styles.stickyCTA} ${visible ? styles.visible : ''}`}>
      <Link to="/contact" className={styles.ctaButton}>
        <i className="fas fa-bolt"></i>
        <span>Get Started</span>
      </Link>
      <button className={styles.topButton} onClick={scrollToTop} aria-label="Back to top">
        <i className="fas fa-chevron-up"></i>
      </button>
    </div>
  );
};

export default StickyCTA;
