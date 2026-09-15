import React from 'react';
import styles from './StatInfographic.module.css';

const StatInfographic = ({ type }) => {
  switch (type) {
    case 'automations':
      return (
        <div className={styles.statInfoContainer}>
          <div className={styles.swarmBarTrack}>
            <div className={styles.segAgents} title="Swarm Agents: 48%"></div>
            <div className={styles.segOcr} title="OCR & ERP: 32%"></div>
            <div className={styles.segPipelines} title="Data Pipelines: 20%"></div>
          </div>
          <div className={styles.legendRow}>
            <span className={styles.legItem}><span className={styles.dotCyan}></span> Swarms 48%</span>
            <span className={styles.legItem}><span className={styles.dotGreen}></span> OCR 32%</span>
            <span className={styles.legItem}><span className={styles.dotPurple}></span> Pipelines 20%</span>
          </div>
          <div className={styles.statPill}>
            <span className={styles.livePulseDot}></span>
            <span>500+ ACTIVE AUTONOMOUS NODES</span>
          </div>
        </div>
      );

    case 'satisfaction':
      return (
        <div className={styles.statInfoContainer}>
          <div className={styles.starsRow}>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <span className={styles.ratingScore}>4.98 / 5.0</span>
          </div>
          <div className={styles.gaugeTrack}>
            <div className={styles.gaugeFill}></div>
          </div>
          <div className={styles.statPill}>
            <i className="fas fa-certificate" style={{ color: '#10b981' }}></i>
            <span>NPS +92 • 98% RETENTION RATE</span>
          </div>
        </div>
      );

    case 'roi':
      return (
        <div className={styles.statInfoContainer}>
          <div className={styles.roiCompare}>
            <div className={styles.roiBarRow}>
              <span className={styles.roiLbl}>Traditional</span>
              <div className={styles.roiTrack}>
                <div className={styles.roiTradFill}>1.0x</div>
              </div>
            </div>
            <div className={styles.roiBarRow}>
              <span className={styles.roiLblAi}>AI Swarms</span>
              <div className={styles.roiTrack}>
                <div className={styles.roiAiFill}>4.8x (+380%)</div>
              </div>
            </div>
          </div>
          <div className={styles.statPill}>
            <i className="fas fa-bolt" style={{ color: '#00e5ff' }}></i>
            <span>AVERAGE BREAK-EVEN: 42 DAYS</span>
          </div>
        </div>
      );

    case 'savings':
      return (
        <div className={styles.statInfoContainer}>
          <div className={styles.sparklineContainer}>
            <svg className={styles.sparklineSvg} viewBox="0 0 120 28">
              <path
                d="M 0,4 Q 30,6 60,18 T 120,26"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="120" cy="26" r="3" fill="#10b981" />
            </svg>
            <div className={styles.sparklineLabel}>
              <span className={styles.dropDelta}>-84%</span>
              <span className={styles.dropSub}>Cost / Task</span>
            </div>
          </div>
          <div className={styles.statPill}>
            <i className="fas fa-coins" style={{ color: '#10b981' }}></i>
            <span>$12.4M CUMULATIVE CLIENT OPEX SAVED</span>
          </div>
        </div>
      );

    default:
      return null;
  }
};

export default StatInfographic;
