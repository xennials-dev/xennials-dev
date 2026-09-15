import React, { useState } from 'react';
import styles from './AIComparisonInfographic.module.css';

const AIComparisonInfographic = () => {
  const [activeTab, setActiveTab] = useState('matrix'); // 'matrix' | 'logic' | 'decision'
  const [expandedDecision, setExpandedDecision] = useState('ai'); // 'ai' | 'traditional' | 'both'
  const [isModalOpen, setIsModalOpen] = useState(false);

  const matrixData = [
    {
      feature: 'Foundation',
      icon: 'fas fa-brain',
      traditional: 'Deterministic (Rule-based)',
      traditionalDetail: 'Strict boolean trees; crashes on unexpected inputs',
      ai: 'Probabilistic (Context-driven)',
      aiDetail: 'Neural contextual understanding and intent evaluation',
      winner: 'ai'
    },
    {
      feature: 'Adaptability',
      icon: 'fas fa-sync-alt',
      traditional: 'Rigid; breaks when rules shift',
      traditionalDetail: 'Requires developer intervention and code deployment',
      ai: 'Adaptive; learns from patterns',
      aiDetail: 'Self-adjusting monitored feedback loops evolve dynamically',
      winner: 'ai'
    },
    {
      feature: 'Data Types',
      icon: 'fas fa-database',
      traditional: 'Requires perfectly structured data',
      traditionalDetail: 'Strict SQL schemas, CSVs, fixed API payloads',
      ai: 'Synthesizes unstructured data',
      aiDetail: 'Scans raw PDFs, emails, voice, images, messy docs',
      winner: 'ai'
    },
    {
      feature: 'Operating Cost',
      icon: 'fas fa-chart-line',
      traditional: 'Scales linearly with human effort',
      traditionalDetail: 'More volume requires hiring more operators',
      ai: 'Flat cost with exponential output',
      aiDetail: 'Fixed compute overhead producing 10x-100x task execution',
      winner: 'ai'
    }
  ];

  return (
    <div className={styles.container}>
      {/* Top Bar with Live Badge and Status */}
      <div className={styles.topBar}>
        <div className={styles.badgeWrapper}>
          <span className={styles.liveBadge}>
            <span className={styles.pulseDot}></span>
            LIVE DASHBOARD
          </span>
          <span className={styles.metaTag}>ARCH // PARADIGM COMPARISON</span>
        </div>
        <div className={styles.windowControls}>
          <button 
            type="button"
            className={styles.expandBtn}
            onClick={() => setIsModalOpen(true)}
            title="Expand Infographic"
            aria-label="Expand Infographic"
          >
            <i className="fas fa-expand-alt"></i>
          </button>
          <span className={styles.dot}></span>
          <span className={styles.dot}></span>
          <span className={styles.dot}></span>
        </div>
      </div>

      {/* Infographic Header */}
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>AI Automation vs. Traditional Software</h3>
        </div>
        <p className={styles.subtitle}>
          <strong>Deliverable Core:</strong> Traditional software provides a <em>tool</em> for humans to execute a process; AI automation acts as an autonomous, self-contained <em>system</em> architected to drive a specific outcome.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className={styles.tabBar}>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === 'matrix' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('matrix')}
        >
          <i className="fas fa-th-list"></i> Core Differences
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === 'logic' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('logic')}
        >
          <i className="fas fa-project-diagram"></i> The Logic & Speed
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === 'decision' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('decision')}
        >
          <i className="fas fa-balance-scale"></i> When to Choose
        </button>
      </div>

      {/* TAB 1: CORE MATRIX */}
      {activeTab === 'matrix' && (
        <div className={styles.matrixView}>
          <div className={styles.matrixHeaderRow}>
            <div className={styles.colHeaderFeature}>Dimension</div>
            <div className={styles.colHeaderTrad}>
              <span className={styles.tagTrad}><i className="fas fa-code"></i> Traditional Software</span>
            </div>
            <div className={styles.colHeaderAi}>
              <span className={styles.tagAi}><i className="fas fa-sparkles"></i> AI Automation</span>
            </div>
          </div>

          <div className={styles.matrixList}>
            {matrixData.map((item, idx) => (
              <div key={idx} className={styles.matrixRow}>
                <div className={styles.featureCol}>
                  <i className={`${item.icon} ${styles.featureIcon}`}></i>
                  <span>{item.feature}</span>
                </div>
                <div className={styles.tradCol}>
                  <div className={styles.cellMain}>{item.traditional}</div>
                  <div className={styles.cellSub}>{item.traditionalDetail}</div>
                </div>
                <div className={styles.aiCol}>
                  <div className={styles.cellMain}>{item.ai}</div>
                  <div className={styles.cellSub}>{item.aiDetail}</div>
                  <span className={styles.advantageBadge}>Advantage</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: LOGIC & ARCHITECTURE */}
      {activeTab === 'logic' && (
        <div className={styles.logicView}>
          {/* Visual Architecture Comparison */}
          <div className={styles.pipelineGrid}>
            <div className={styles.pipelineCardTrad}>
              <div className={styles.pipelineHeader}>
                <span className={styles.pipelineTag}>Deterministic Logic</span>
                <h5>Traditional Flow</h5>
              </div>
              <div className={styles.flowTrack}>
                <div className={styles.flowNode}>Input Data</div>
                <i className="fas fa-arrow-down"></i>
                <div className={`${styles.flowNode} ${styles.rigidGate}`}>
                  Strict If/Then Logic Gates
                </div>
                <i className="fas fa-arrow-down"></i>
                <div className={`${styles.flowNode} ${styles.errorProne}`}>
                  Match Rule <em>OR</em> Hard Exception/Fail
                </div>
              </div>
              <p className={styles.pipelineDesc}>
                Requires exact step-by-step instruction. If an input falls outside rigid rules, the system fails to act.
              </p>
            </div>

            <div className={styles.pipelineCardAi}>
              <div className={styles.pipelineHeader}>
                <span className={styles.pipelineTagAi}>Probabilistic Logic</span>
                <h5>AI Automation Flow</h5>
              </div>
              <div className={styles.flowTrack}>
                <div className={styles.flowNode}>Unstructured Input</div>
                <i className="fas fa-arrow-down"></i>
                <div className={`${styles.flowNode} ${styles.neuralGate}`}>
                  Context & Intent Synthesis
                </div>
                <i className="fas fa-arrow-down"></i>
                <div className={`${styles.flowNode} ${styles.successExec}`}>
                  Autonomous Execution <span>(Human loop on low conf)</span>
                </div>
              </div>
              <p className={styles.pipelineDesc}>
                Understands context, nuance, and intent rather than just keywords. Synthesizes edge cases naturally.
              </p>
            </div>
          </div>

          {/* Deep Dive Pillars */}
          <div className={styles.deepDiveRow}>
            <div className={styles.deepDiveBox}>
              <div className={styles.deepDiveTitle}>
                <i className="fas fa-wrench"></i> Maintenance Cycle
              </div>
              <p>
                <strong>Traditional:</strong> When business requirements shift, static code must be manually rewritten, tested, and redeployed.
              </p>
              <p className={styles.highlightAi}>
                <strong>AI Automation:</strong> Utilizes monitored feedback loops to continuously adapt to changing inputs without breaking pipelines.
              </p>
            </div>

            <div className={styles.deepDiveBox}>
              <div className={styles.deepDiveTitle}>
                <i className="fas fa-bolt"></i> Development Speed
              </div>
              <p>
                <strong>Traditional:</strong> Requires architecting and coding every single logic tree and branch from scratch over months.
              </p>
              <p className={styles.highlightAi}>
                <strong>AI Automation:</strong> Leverages foundational model intelligence to deploy functional systems in days rather than quarters.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DECISION MATRIX */}
      {activeTab === 'decision' && (
        <div className={styles.decisionView}>
          <div className={styles.decisionSelector}>
            <button
              type="button"
              className={`${styles.selBtn} ${expandedDecision === 'ai' ? styles.selActiveAi : ''}`}
              onClick={() => setExpandedDecision('ai')}
            >
              <i className="fas fa-rocket"></i> When to Choose AI Automation
            </button>
            <button
              type="button"
              className={`${styles.selBtn} ${expandedDecision === 'traditional' ? styles.selActiveTrad : ''}`}
              onClick={() => setExpandedDecision('traditional')}
            >
              <i className="fas fa-desktop"></i> When to Choose Traditional Software
            </button>
          </div>

          {expandedDecision === 'ai' ? (
            <div className={styles.decisionContentCardAi}>
              <div className={styles.decisionBanner}>
                <span className={styles.recTag}>RECOMMENDED FOR ENTERPRISE OPERATIONAL EFFICIENCY</span>
                <h4>Choose AI Automation If:</h4>
              </div>
              <ul className={styles.checkList}>
                <li>
                  <div className={styles.checkIcon}><i className="fas fa-check-circle"></i></div>
                  <div>
                    <strong>Scaling Internal Operations:</strong> You need to rapidly scale operational output without proportionately hiring more human headcount.
                  </div>
                </li>
                <li>
                  <div className={styles.checkIcon}><i className="fas fa-check-circle"></i></div>
                  <div>
                    <strong>Handling Ambiguity & Judgment:</strong> Your business processes involve nuance (e.g. qualifying complex sales leads, evaluating unstructured invoices, triaging tier-1 support tickets).
                  </div>
                </li>
                <li>
                  <div className={styles.checkIcon}><i className="fas fa-check-circle"></i></div>
                  <div>
                    <strong>Autonomous Outcome Delivery:</strong> You want a system that autonomously drives an end goal (e.g., booking discovery meetings on calendars) rather than a passive tool (e.g., a CRM just logging rows).
                  </div>
                </li>
              </ul>
            </div>
          ) : (
            <div className={styles.decisionContentCardTrad}>
              <div className={styles.decisionBanner}>
                <span className={styles.recTagTrad}>BEST FIT FOR STATIC CONSUMER PRODUCTS</span>
                <h4>Choose Traditional Software If:</h4>
              </div>
              <ul className={styles.checkList}>
                <li>
                  <div className={styles.checkIconTrad}><i className="fas fa-check"></i></div>
                  <div>
                    <strong>Public Facing Products:</strong> You are building a consumer-facing mobile app or multi-tenant SaaS platform to sell to the open market.
                  </div>
                </li>
                <li>
                  <div className={styles.checkIconTrad}><i className="fas fa-check"></i></div>
                  <div>
                    <strong>100% Fixed Workflows:</strong> Your workflow is strictly predictable, mathematical, perfectly structured, and never deviates from pre-set paths.
                  </div>
                </li>
                <li>
                  <div className={styles.checkIconTrad}><i className="fas fa-check"></i></div>
                  <div>
                    <strong>Standard CRUD & Storage:</strong> You simply require a conventional SQL database, simple internal admin table, or standard REST pass-through API.
                  </div>
                </li>
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Expanded Modal View */}
      {isModalOpen && (
        <div className={styles.modalBackdrop} onClick={() => setIsModalOpen(false)}>
          <div className={styles.modalCard} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div className={styles.badgeWrapper}>
                <span className={styles.liveBadge}><span className={styles.pulseDot}></span> FULL INFOGRAPHIC VIEW</span>
              </div>
              <button 
                type="button" 
                className={styles.closeModalBtn}
                onClick={() => setIsModalOpen(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className={styles.modalBody}>
              <h2 className={styles.modalTitle}>AI Automation vs. Traditional Software</h2>
              <p className={styles.modalIntro}>
                The fundamental difference between these two approaches lies in their deliverables: traditional software provides a tool that humans use to execute a process, whereas AI automation acts as a self-contained system architected to drive a specific outcome.
              </p>

              {/* Complete Infographic Breakdown */}
              <div className={styles.modalSection}>
                <h4 className={styles.sectionHeading}><i className="fas fa-th"></i> Core Differences at a Glance</h4>
                <div className={styles.tableResponsive}>
                  <table className={styles.compTable}>
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>Traditional Software</th>
                        <th>AI Automation</th>
                      </tr>
                    </thead>
                    <tbody>
                      {matrixData.map((row, i) => (
                        <tr key={i}>
                          <td><strong>{row.feature}</strong></td>
                          <td className={styles.tradCell}>{row.traditional}</td>
                          <td className={styles.aiCell}>{row.ai}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className={styles.modalSection}>
                <h4 className={styles.sectionHeading}><i className="fas fa-code-branch"></i> The Logic: Deterministic vs. Probabilistic</h4>
                <div className={styles.twoColGrid}>
                  <div className={styles.infoBlock}>
                    <h5>Traditional Software:</h5>
                    <p>Operates on strict if/then logic gates. You must tell the system exactly what to do step-by-step. If an input falls outside these rigid rules, the software generates an error and fails to act.</p>
                  </div>
                  <div className={styles.infoBlockAi}>
                    <h5>AI Automation:</h5>
                    <p>Operates probabilistically, allowing it to understand context, nuance, and intent rather than just matching keywords. It can synthesize complex information and handle edge cases naturally, escalating to a human operator only when its confidence is low.</p>
                  </div>
                </div>

                <div className={styles.twoColGrid} style={{ marginTop: '16px' }}>
                  <div className={styles.infoBlock}>
                    <h5>Maintenance Cycle:</h5>
                    <p>When business requirements shift, traditional static code must be manually rewritten, tested, and redeployed. AI systems utilize monitored feedback loops to continuously adapt to changing inputs without breaking.</p>
                  </div>
                  <div className={styles.infoBlockAi}>
                    <h5>Development Speed:</h5>
                    <p>Because AI automation leverages existing foundational intelligence rather than building every logic tree from scratch, it can often be deployed significantly faster than traditional custom enterprise software builds.</p>
                  </div>
                </div>
              </div>

              <div className={styles.modalSection}>
                <h4 className={styles.sectionHeading}><i className="fas fa-check-double"></i> When to Choose Which?</h4>
                <div className={styles.twoColGrid}>
                  <div className={styles.infoBlock}>
                    <h5>Choose Traditional Software if:</h5>
                    <ul>
                      <li>You are building a consumer-facing product or SaaS platform to sell to the public.</li>
                      <li>Your workflow is highly predictable, perfectly structured, and never varies.</li>
                      <li>You simply need a standard database, internal dashboard, or basic API connection.</li>
                    </ul>
                  </div>
                  <div className={styles.infoBlockAi}>
                    <h5>Choose AI Automation if:</h5>
                    <ul>
                      <li>You need to rapidly scale internal operations without proportionately increasing your human headcount.</li>
                      <li>Your processes involve ambiguity and judgment, such as qualifying sales leads or triaging support tickets.</li>
                      <li>You want a system that executes an autonomous outcome (e.g., booking meetings) rather than a static tool (e.g., a CRM tracking leads).</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIComparisonInfographic;
