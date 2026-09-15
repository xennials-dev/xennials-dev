import React, { useState, useEffect, useRef } from 'react';
import StatInfographic from '../StatInfographic/StatInfographic';
import styles from './Counter.module.css';

const Counter = ({ end, duration = 2200, decimals = 0, suffix = '', prefix = '', label, icon, type }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4); // Quartic ease out
      const currentVal = eased * end;
      setCount(decimals > 0 ? parseFloat(currentVal.toFixed(decimals)) : Math.floor(currentVal));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration, decimals]);

  return (
    <div ref={ref} className={`${styles.counter} ${isVisible ? styles.active : ''}`}>
      {icon && (
        <div className={styles.iconWrapper}>
          <i className={`${styles.icon} ${icon}`}></i>
        </div>
      )}
      <div className={styles.valueGroup}>
        <span className={styles.value}>
          {prefix}{decimals > 0 ? count.toFixed(decimals) : count.toLocaleString()}{suffix}
        </span>
      </div>
      <span className={styles.label}>{label}</span>
      {type && <StatInfographic type={type} />}
    </div>
  );
};

export default Counter;

