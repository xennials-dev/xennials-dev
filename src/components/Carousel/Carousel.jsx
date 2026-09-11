import React, { useState, useEffect, useCallback } from 'react';
import styles from './Carousel.module.css';

const Carousel = ({ items = [], autoPlay = true, interval = 5000 }) => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Guard: don't render if no items
  if (!items || items.length === 0) {
    return null;
  }

  const next = useCallback(() => {
    setCurrent(prev => (prev + 1) % items.length);
  }, [items.length]);

  const prev = useCallback(() => {
    setCurrent(prev => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (autoPlay && !isPaused && items.length > 1) {
      const timer = setInterval(next, interval);
      return () => clearInterval(timer);
    }
  }, [autoPlay, isPaused, next, interval, items.length]);

  // Reset current if items change
  useEffect(() => {
    if (current >= items.length) setCurrent(0);
  }, [items.length, current]);

  return (
    <div
      className={styles.carousel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
    >
      <div className={styles.track}>
        <div
          className={styles.slides}
          style={{ transform: `translateX(-${current * 100}%)` }}
          aria-live={isPaused ? 'polite' : 'off'}
        >
          {items.map((item, index) => (
            <div
              key={`slide-${index}-${item.name}`}
              className={styles.slide}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${index + 1} of ${items.length}`}
              aria-hidden={index !== current}
            >
              <div className={styles.card}>
                <div className={styles.quoteIcon} aria-hidden="true">
                  <i className="fas fa-quote-left"></i>
                </div>
                <blockquote className={styles.text}>{item.text}</blockquote>
                <div className={styles.author}>
                  <img
                    src={item.avatar}
                    alt=""
                    className={styles.avatar}
                    loading="lazy"
                  />
                  <div className={styles.authorInfo}>
                    <cite className={styles.name}>{item.name}</cite>
                    <span className={styles.role}>{item.role}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {items.length > 1 && (
        <>
          <button className={`${styles.nav} ${styles.prev}`} onClick={prev} aria-label="Previous testimonial">
            <i className="fas fa-chevron-left" aria-hidden="true"></i>
          </button>
          <button className={`${styles.nav} ${styles.next}`} onClick={next} aria-label="Next testimonial">
            <i className="fas fa-chevron-right" aria-hidden="true"></i>
          </button>
          <div className={styles.dots} role="tablist" aria-label="Slide navigation">
            {items.map((_, index) => (
              <button
                key={`dot-${index}`}
                className={`${styles.dot} ${index === current ? styles.dotActive : ''}`}
                onClick={() => setCurrent(index)}
                role="tab"
                aria-selected={index === current}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Carousel;
