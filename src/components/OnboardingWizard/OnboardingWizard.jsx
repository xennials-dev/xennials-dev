import React, { useState } from 'react';
import styles from './OnboardingWizard.module.css';
import { getApiUrl } from '../../utils/api';

const TECH_TOOLS = [
  { id: 'slack', name: 'Slack', icon: 'fab fa-slack', category: 'Communication' },
  { id: 'salesforce', name: 'Salesforce', icon: 'fas fa-cloud', category: 'CRM' },
  { id: 'hubspot', name: 'HubSpot', icon: 'fas fa-hubspot', category: 'Marketing' },
  { id: 'notion', name: 'Notion', icon: 'fas fa-book', category: 'Knowledge' },
  { id: 'zendesk', name: 'Zendesk', icon: 'fas fa-ticket-alt', category: 'Support' },
  { id: 'quickbooks', name: 'QuickBooks', icon: 'fas fa-file-invoice-dollar', category: 'Finance' },
  { id: 'postgres', name: 'PostgreSQL', icon: 'fas fa-database', category: 'Database' },
  { id: 'snowflake', name: 'Snowflake', icon: 'fas fa-snowflake', category: 'Data Warehouse' },
];

const AUTOMATION_GOALS = [
  { id: 'lead', title: 'Lead Qualification & CRM Routing', desc: 'Instant scoring and Slack/Salesforce dispatches' },
  { id: 'ocr', title: 'Financial OCR & ERP Auto-Pay', desc: 'Line-item extraction and ERP invoice validation' },
  { id: 'support', title: '24/7 Customer Support Swarms', desc: '74% automated ticket resolution with RAG search' },
  { id: 'data', title: 'Real-time ETL Data Pipelines', desc: 'Automated data cleaning and vector store sync' },
];

const OnboardingWizard = ({ isOpen, onClose, defaultPlan = 'Professional Swarm' }) => {
  const [step, setStep] = useState(1);
  const [selectedTools, setSelectedTools] = useState(['slack', 'salesforce']);
  const [selectedGoal, setSelectedGoal] = useState(AUTOMATION_GOALS[0]);
  const [workEmail, setWorkEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  if (!isOpen) return null;

  const toggleTool = (toolId) => {
    if (selectedTools.includes(toolId)) {
      setSelectedTools(selectedTools.filter(id => id !== toolId));
    } else {
      setSelectedTools([...selectedTools, toolId]);
    }
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    if (!workEmail || !companyName) return;

    try {
      await fetch(getApiUrl('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: companyName + ' Lead',
          email: workEmail,
          company: companyName,
          budget: defaultPlan || 'Custom Workspace Sprint',
          message: `Onboarding Wizard Blueprint: Stack [${selectedTools.join(', ')}], Swarm Goal: [${selectedGoal?.title || 'Lead Gen'}]. Plan: ${defaultPlan}`
        })
      });
    } catch (err) {
      console.warn('Onboarding dispatch non-fatal fallback:', err.message);
    }

    setIsCompleted(true);
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>

        {/* Wizard Step Progress Bar */}
        {!isCompleted && (
          <div className={styles.progressBar}>
            <div className={styles.stepIndicator}>
              <span className={`${styles.stepDot} ${step >= 1 ? styles.activeDot : ''}`}>1</span>
              <span className={styles.stepTitle}>Tech Stack</span>
            </div>
            <div className={styles.stepLine}></div>
            <div className={styles.stepIndicator}>
              <span className={`${styles.stepDot} ${step >= 2 ? styles.activeDot : ''}`}>2</span>
              <span className={styles.stepTitle}>Use Case</span>
            </div>
            <div className={styles.stepLine}></div>
            <div className={styles.stepIndicator}>
              <span className={`${styles.stepDot} ${step >= 3 ? styles.activeDot : ''}`}>3</span>
              <span className={styles.stepTitle}>Day-1 Blueprint</span>
            </div>
          </div>
        )}

        {/* Step 1: Select Tech Stack */}
        {step === 1 && !isCompleted && (
          <div className={styles.stepBody}>
            <h3 className={styles.stepHeading}>Select Your Current Tech Stack & Integrations</h3>
            <p className={styles.stepSub}>Choose the tools your team uses daily. Xennials native adapters will connect automatically.</p>

            <div className={styles.toolsGrid}>
              {TECH_TOOLS.map(tool => {
                const isSelected = selectedTools.includes(tool.id);
                return (
                  <button
                    type="button"
                    key={tool.id}
                    className={`${styles.toolCard} ${isSelected ? styles.selectedTool : ''}`}
                    onClick={() => toggleTool(tool.id)}
                  >
                    <i className={`${tool.icon} ${styles.toolIcon}`}></i>
                    <span className={styles.toolName}>{tool.name}</span>
                    <span className={styles.toolCategory}>{tool.category}</span>
                  </button>
                );
              })}
            </div>

            <div className={styles.stepFooter}>
              <span>Selected {selectedTools.length} tools</span>
              <button className={styles.nextBtn} onClick={handleNext} disabled={selectedTools.length === 0}>
                Next: Choose Use Case <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Select Automation Goals */}
        {step === 2 && !isCompleted && (
          <div className={styles.stepBody}>
            <h3 className={styles.stepHeading}>What is your primary automation goal?</h3>
            <p className={styles.stepSub}>Select the core operational workflow you want to deploy on day 1.</p>

            <div className={styles.goalsGrid}>
              {AUTOMATION_GOALS.map(goal => (
                <button
                  type="button"
                  key={goal.id}
                  className={`${styles.goalCard} ${selectedGoal.id === goal.id ? styles.selectedGoal : ''}`}
                  onClick={() => setSelectedGoal(goal)}
                >
                  <h4 className={styles.goalTitle}>{goal.title}</h4>
                  <p className={styles.goalDesc}>{goal.desc}</p>
                </button>
              ))}
            </div>

            <div className={styles.stepFooter}>
              <button className={styles.backBtn} onClick={handleBack}>
                <i className="fas fa-arrow-left"></i> Back
              </button>
              <button className={styles.nextBtn} onClick={handleNext}>
                Next: Generate Blueprint <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Personalized Day-1 Blueprint & Account Activation */}
        {step === 3 && !isCompleted && (
          <form onSubmit={handleFinalSubmit} className={styles.stepBody}>
            <h3 className={styles.stepHeading}>Your Day-1 AI Workspace Blueprint Is Ready</h3>
            <p className={styles.stepSub}>Selected Plan: <strong>{defaultPlan}</strong></p>

            <div className={styles.blueprintCard}>
              <div className={styles.blueprintHeader}>
                <i className="fas fa-sitemap"></i> Customized Architecture Flow
              </div>

              <div className={styles.blueprintFlow}>
                <div className={styles.flowBox}>
                  <strong>Stack Input:</strong>
                  <span>{selectedTools.map(t => t.toUpperCase()).join(', ')}</span>
                </div>
                <i className="fas fa-long-arrow-alt-right"></i>
                <div className={styles.flowBox}>
                  <strong>AI Swarm:</strong>
                  <span>{selectedGoal.title}</span>
                </div>
              </div>

              <div className={styles.setupTimeBadge}>
                <i className="fas fa-clock"></i> Estimated Setup & SLA Deployment: <strong>Under 24 Hours</strong>
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Corporate Work Email *</label>
                <input
                  type="email"
                  required
                  className={styles.input}
                  placeholder="alex@enterprise.com"
                  value={workEmail}
                  onChange={e => setWorkEmail(e.target.value)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Company Name *</label>
                <input
                  type="text"
                  required
                  className={styles.input}
                  placeholder="CyberTech Systems Inc."
                  value={companyName}
                  onChange={e => setCompanyName(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.stepFooter}>
              <button type="button" className={styles.backBtn} onClick={handleBack}>
                <i className="fas fa-arrow-left"></i> Back
              </button>
              <button type="submit" className={styles.submitBtn}>
                <i className="fas fa-rocket"></i> Launch Custom Workspace Setup
              </button>
            </div>
          </form>
        )}

        {/* Success Screen */}
        {isCompleted && (
          <div className={styles.successScreen}>
            <div className={styles.successIcon}>
              <i className="fas fa-check-circle"></i>
            </div>
            <h3 className={styles.successTitle}>Workspace Architecture Dispatched!</h3>
            <p className={styles.successSub}>
              We have generated your custom Day-1 workflow for <strong>{companyName}</strong>. Check <strong>{workEmail}</strong> for your workspace credentials and API keys.
            </p>

            <button className={styles.finishBtn} onClick={onClose}>
              Return to Platform
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OnboardingWizard;
