import React from 'react';
import styles from './ValueInfographic.module.css';

const ValueInfographic = ({ type }) => {
  switch (type) {
    case 'innovation':
      return (
        <div className={styles.infographicBox}>
          <div className={styles.diagramHeader}>
            <span className={styles.diagramTag}>FRONTIER R&D PIPELINE</span>
            <span className={styles.diagramStatus}>BREACHED</span>
          </div>

          <div className={styles.boundaryGraphic}>
            <div className={styles.zoneConventional}>
              <span>CONVENTIONAL</span>
            </div>
            <div className={styles.barrierLine}>
              <span className={styles.barrierText}>LIMIT</span>
            </div>
            <div className={styles.zoneFrontier}>
              <span className={styles.glowText}>IMPOSSIBLE → SOLVED</span>
              <div className={styles.breakthroughOrb}>
                <span className={styles.orbPulse}></span>
                <i className="fas fa-bolt"></i>
              </div>
            </div>
          </div>

          <div className={styles.metricsRow}>
            <div className={styles.metricItem}>
              <span className={styles.metricVal}>0 → 1</span>
              <span className={styles.metricLbl}>Novel Solutions</span>
            </div>
            <div className={styles.metricDivider}></div>
            <div className={styles.metricItem}>
              <span className={styles.metricVal}>99.4%</span>
              <span className={styles.metricLbl}>Success Rate</span>
            </div>
          </div>
        </div>
      );

    case 'partnership':
      return (
        <div className={styles.infographicBox}>
          <div className={styles.diagramHeader}>
            <span className={styles.diagramTag}>STRATEGIC CO-PILOT</span>
            <span className={styles.diagramStatus}>SYNCED</span>
          </div>

          <div className={styles.synergyTrack}>
            <div className={styles.synergyNode}>
              <i className="fas fa-building"></i>
              <span>Client Team</span>
            </div>
            <div className={styles.syncPulseBridge}>
              <div className={styles.syncStream}></div>
              <span className={styles.syncPill}>24/7 SLA CO-PILOT</span>
            </div>
            <div className={styles.synergyNodeAi}>
              <i className="fas fa-microchip"></i>
              <span>Xennials Swarm</span>
            </div>
          </div>

          <div className={styles.metricsRow}>
            <div className={styles.metricItem}>
              <span className={styles.metricVal}>98%</span>
              <span className={styles.metricLbl}>Client Retention</span>
            </div>
            <div className={styles.metricDivider}></div>
            <div className={styles.metricItem}>
              <span className={styles.metricVal}>100%</span>
              <span className={styles.metricLbl}>Aligned Goals</span>
            </div>
          </div>
        </div>
      );

    case 'engineering':
      return (
        <div className={styles.infographicBox}>
          <div className={styles.diagramHeader}>
            <span className={styles.diagramTag}>PRODUCTION QUALITY GATES</span>
            <span className={styles.diagramStatus}>ZERO DEBT</span>
          </div>

          <div className={styles.pipelineSteps}>
            <div className={styles.stepBadge}>
              <i className="fas fa-check-circle"></i> CI/CD Strict Audit
            </div>
            <div className={styles.stepConnector}></div>
            <div className={styles.stepBadge}>
              <i className="fas fa-shield-alt"></i> SOC2 & HIPAA
            </div>
            <div className={styles.stepConnector}></div>
            <div className={styles.stepBadgeActive}>
              <i className="fas fa-rocket"></i> 99.99% Uptime SLA
            </div>
          </div>

          <div className={styles.metricsRow}>
            <div className={styles.metricItem}>
              <span className={styles.metricVal}>0.0%</span>
              <span className={styles.metricLbl}>Technical Debt</span>
            </div>
            <div className={styles.metricDivider}></div>
            <div className={styles.metricItem}>
              <span className={styles.metricVal}>99.99%</span>
              <span className={styles.metricLbl}>System Uptime</span>
            </div>
          </div>
        </div>
      );

    case 'impact':
      return (
        <div className={styles.infographicBox}>
          <div className={styles.diagramHeader}>
            <span className={styles.diagramTag}>COMMUNITY & ENTERPRISE</span>
            <span className={styles.diagramStatus}>GLOBAL SCALE</span>
          </div>

          <div className={styles.globeNodeDisplay}>
            <div className={styles.impactOrbit}>
              <div className={`${styles.nodeDot} ${styles.dotAmerica}`}>
                <span>SF</span>
              </div>
              <div className={`${styles.nodeDot} ${styles.dotEurope}`}>
                <span>LON</span>
              </div>
              <div className={`${styles.nodeDot} ${styles.dotAsia}`}>
                <span>SIN</span>
              </div>
              <div className={styles.orbitPulseCenter}>
                <i className="fas fa-globe-americas"></i>
              </div>
            </div>
          </div>

          <div className={styles.metricsRow}>
            <div className={styles.metricItem}>
              <span className={styles.metricVal}>30+</span>
              <span className={styles.metricLbl}>Industries</span>
            </div>
            <div className={styles.metricDivider}></div>
            <div className={styles.metricItem}>
              <span className={styles.metricVal}>500k+</span>
              <span className={styles.metricLbl}>Hours Reclaimed</span>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};

export default ValueInfographic;
