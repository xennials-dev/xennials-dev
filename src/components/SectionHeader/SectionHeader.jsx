import React from 'react';
import ScrollAnimation from '../ScrollAnimation/ScrollAnimation';
import styles from './SectionHeader.module.css';

const SectionHeader = ({ label, title, description, center = true }) => {
  return (
    <div className={`${styles.header} ${center ? styles.center : ''}`}>
      <ScrollAnimation direction="up">
        {label && (
          <span className={styles.label}>
            <span className={styles.labelLine}></span>
            {label}
          </span>
        )}
        <h2 className={styles.title}>{title}</h2>
        {description && <p className={styles.description}>{description}</p>}
      </ScrollAnimation>
    </div>
  );
};

export default SectionHeader;
