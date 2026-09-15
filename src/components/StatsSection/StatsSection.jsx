import React from 'react';
import Counter from '../Counter/Counter';
import ScrollAnimation from '../ScrollAnimation/ScrollAnimation';
import styles from './StatsSection.module.css';

const StatsSection = () => {
  const stats = [
    { type: 'automations', end: 500, suffix: '+', label: 'Automations Deployed', icon: 'fas fa-robot', decimals: 0 },
    { type: 'satisfaction', end: 99.8, suffix: '%', label: 'Client Satisfaction', icon: 'fas fa-heart', decimals: 1 },
    { type: 'roi', end: 4.8, suffix: 'x', label: 'Average ROI Multiplier', icon: 'fas fa-chart-line', decimals: 1 },
    { type: 'savings', end: 12.4, prefix: '$', suffix: 'M', label: 'Client Operational Savings', icon: 'fas fa-piggy-bank', decimals: 1 },
  ];

  return (
    <section className={styles.stats}>
      <div className="container">
        <ScrollAnimation direction="up">
          <div className={styles.grid}>
            {stats.map((stat, index) => (
              <Counter
                key={index}
                type={stat.type}
                end={stat.end}
                decimals={stat.decimals}
                prefix={stat.prefix}
                suffix={stat.suffix}
                label={stat.label}
                icon={stat.icon}
              />
            ))}
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};

export default StatsSection;

