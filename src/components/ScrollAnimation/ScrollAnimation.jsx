import React, { useRef, useEffect, useState } from 'react';
import styles from './ScrollAnimation.module.css';

const ScrollAnimation = ({ 
  children, 
  direction = 'up', 
  delay = 0, 
  threshold = 0.1, 
  className = '',
  once = true // only animate once by default
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(entry.target);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once]);

  const directionClass = {
    up: styles.fadeUp,
    down: styles.fadeDown,
    left: styles.fadeLeft,
    right: styles.fadeRight,
    scale: styles.fadeScale,
  }[direction] || styles.fadeUp;

  return (
    <div
      ref={ref}
      className={`${styles.wrapper} ${directionClass} ${isVisible ? styles.visible : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default ScrollAnimation;
