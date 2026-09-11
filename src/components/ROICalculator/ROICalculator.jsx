import React, { useState } from 'react';
import styles from './ROICalculator.module.css';

const ROICalculator = ({ onOpenOnboarding }) => {
  const [teamSize, setTeamSize] = useState(25);
  const [weeklyHours, setWeeklyHours] = useState(12);
  const [hourlyRate, setHourlyRate] = useState(65);

  // Dynamic calculations assuming 75% automation efficiency
  const monthlyHoursSaved = Math.round(teamSize * weeklyHours * 4.33 * 0.75);
  const monthlySavingsDollars = Math.round(monthlyHoursSaved * hourlyRate);
  const annualSavingsDollars = monthlySavingsDollars * 12;

  // Determine tier recommendation
  let recommendedTier = 'Starter Swarm';
  let recommendedPrice = 1999;

  if (monthlyHoursSaved > 3500 || teamSize > 100) {
    recommendedTier = 'Enterprise Swarm';
    recommendedPrice = 9999;
  } else if (monthlyHoursSaved > 800 || teamSize > 15) {
    recommendedTier = 'Professional Swarm';
    recommendedPrice = 4799;
  }

  const roiMultiplier = (annualSavingsDollars / (recommendedPrice * 12)).toFixed(1);

  return (
    <div className={styles.roiCard} id="roi-calculator">
      <div className={styles.header}>
        <span className={styles.badge}>
          <i className="fas fa-calculator"></i> Interactive ROI & Cost Calculator
        </span>
        <h3 className={styles.title}>Estimate Your Automation Savings & Projected ROI</h3>
        <p className={styles.subtitle}>
          Adjust the sliders below to calculate your team's hours saved, annual operational payback, and recommended AI swarm tier.
        </p>
      </div>

      <div className={styles.calculatorGrid}>
        {/* Sliders Input Panel */}
        <div className={styles.sliderPanel}>
          {/* Slider 1: Team Size */}
          <div className={styles.sliderGroup}>
            <div className={styles.sliderHeader}>
              <span className={styles.sliderLabel}>
                <i className="fas fa-users"></i> Team Members:
              </span>
              <span className={styles.sliderValue}>{teamSize} Employees</span>
            </div>
            <input
              type="range"
              min="1"
              max="250"
              value={teamSize}
              onChange={(e) => setTeamSize(parseInt(e.target.value))}
              className={styles.rangeInput}
            />
          </div>

          {/* Slider 2: Weekly Repetitive Hours */}
          <div className={styles.sliderGroup}>
            <div className={styles.sliderHeader}>
              <span className={styles.sliderLabel}>
                <i className="fas fa-clock"></i> Weekly Manual Task Hours / Employee:
              </span>
              <span className={styles.sliderValue}>{weeklyHours} hrs/week</span>
            </div>
            <input
              type="range"
              min="2"
              max="35"
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(parseInt(e.target.value))}
              className={styles.rangeInput}
            />
          </div>

          {/* Slider 3: Hourly Cost */}
          <div className={styles.sliderGroup}>
            <div className={styles.sliderHeader}>
              <span className={styles.sliderLabel}>
                <i className="fas fa-dollar-sign"></i> Average Hourly Blended Rate:
              </span>
              <span className={styles.sliderValue}>${hourlyRate}/hr</span>
            </div>
            <input
              type="range"
              min="25"
              max="150"
              step="5"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(parseInt(e.target.value))}
              className={styles.rangeInput}
            />
          </div>
        </div>

        {/* Calculated Results Display */}
        <div className={styles.resultPanel}>
          <div className={styles.metricsGrid}>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Monthly Hours Reclaimed</span>
              <span className={styles.metricValue}>{monthlyHoursSaved.toLocaleString()} hrs</span>
              <span className={styles.metricSub}>+75% Productivity Boost</span>
            </div>

            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Annual Operational Savings</span>
              <span className={styles.metricValue}>${(annualSavingsDollars / 1000).toFixed(0)}k</span>
              <span className={styles.metricSub}>Direct Payroll Payback</span>
            </div>

            <div className={`${styles.metricCard} ${styles.highlightCard}`}>
              <span className={styles.metricLabel}>Projected Net ROI</span>
              <span className={styles.metricValue}>{roiMultiplier}x ROI</span>
              <span className={styles.metricSub}>Return on Investment</span>
            </div>
          </div>

          {/* Recommended Tier Card */}
          <div className={styles.tierRecommendation}>
            <div className={styles.tierInfo}>
              <span className={styles.tierBadge}>Recommended Plan</span>
              <h4 className={styles.tierName}>{recommendedTier}</h4>
              <span className={styles.tierPrice}>Starting at ${recommendedPrice.toLocaleString()}/mo</span>
            </div>
            <button
              className={styles.tierBtn}
              onClick={() => onOpenOnboarding ? onOpenOnboarding(recommendedTier) : null}
            >
              <span>Activate Personalized Plan</span>
              <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROICalculator;
