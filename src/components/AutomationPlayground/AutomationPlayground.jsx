import React, { useState, useEffect, useRef } from 'react';
import styles from './AutomationPlayground.module.css';

const WORKFLOW_TEMPLATES = [
  {
    id: 'lead-routing',
    title: 'Lead Qualification Swarm',
    badge: 'CRM & Sales',
    icon: 'fas fa-user-check',
    description: 'Autonomous lead score assessment, intent classification, and instant CRM/Slack routing.',
    defaultInput: 'Prospect request: "Looking for enterprise SLA AI pipeline setup for 50,000 monthly transactions."',
    nodes: [
      { id: 1, label: 'Inbound Webhook', icon: 'fas fa-bolt', detail: 'Payload received via API' },
      { id: 2, label: 'LLM Intent Engine', icon: 'fas fa-brain', detail: 'Evaluating enterprise fit score: 96/100' },
      { id: 3, label: 'Salesforce Sync', icon: 'fas fa-database', detail: 'Created Lead #84920 in Salesforce' },
      { id: 4, label: 'Slack & Email Alert', icon: 'fas fa-paper-plane', detail: 'Notified Enterprise AE Team' },
    ],
    logs: [
      { step: 1, message: 'Received Webhook payload from web form [IP: 192.168.1.1]' },
      { step: 2, message: 'Tokenizing input text... Running Gemini Enterprise 1.5 Flash evaluation' },
      { step: 2, message: 'Extracted Intent: Enterprise_Procurement | Urgency: HIGH | Budget: >$50k' },
      { step: 3, message: 'Connecting to Salesforce REST API v58.0... Record created successfully' },
      { step: 4, message: 'Dispatched notification to #sales-enterprise channel' },
      { step: 4, message: 'Workflow completed successfully in 340ms.' },
    ]
  },
  {
    id: 'financial-ocr',
    title: 'Financial Document OCR',
    badge: 'Finance & ERP',
    icon: 'fas fa-file-invoice-dollar',
    description: 'Multi-modal document vision processing, line-item extraction, and ERP invoice validation.',
    defaultInput: 'Invoice PDF attached: INVOICE_2026_9401.pdf (Vendor: CyberTech Systems, Total: $14,250.00)',
    nodes: [
      { id: 1, label: 'Document Ingestion', icon: 'fas fa-file-pdf', detail: 'Received PDF (2.4 MB)' },
      { id: 2, label: 'Vision OCR Extraction', icon: 'fas fa-eye', detail: 'Extracted 14 line items with 99.8% precision' },
      { id: 3, label: 'PO Matching Engine', icon: 'fas fa-layer-group', detail: 'Matched PO #772910 in NetSuite' },
      { id: 4, label: 'Automated Approval', icon: 'fas fa-check-circle', detail: 'Approved for automated ACH payout' },
    ],
    logs: [
      { step: 1, message: 'Ingested document: INVOICE_2026_9401.pdf' },
      { step: 2, message: 'Running OCR & LayoutLMv3 vision model parsing...' },
      { step: 2, message: 'Extracted: Vendor "CyberTech Systems", Tax ID "XX-XXXX123", Amount "$14,250.00"' },
      { step: 3, message: 'Querying NetSuite ERP for PO #772910... Line item match verified' },
      { step: 4, message: 'Auto-approval criteria met (Variance < 0.01%)' },
      { step: 4, message: 'Workflow completed successfully in 510ms.' },
    ]
  },
  {
    id: 'support-agent',
    title: 'Customer Support Swarm',
    badge: 'Support & CX',
    icon: 'fas fa-headset',
    description: 'Sentiment analysis, RAG knowledge retrieval, and automated resolution drafting.',
    defaultInput: 'Customer ticket: "API returning HTTP 429 rate limit error when submitting batch requests."',
    nodes: [
      { id: 1, label: 'Zendesk Ticket', icon: 'fas fa-ticket-alt', detail: 'Inbound ticket #10492' },
      { id: 2, label: 'Sentiment & Categorization', icon: 'fas fa-microchip', detail: 'Category: API / Rate Limits' },
      { id: 3, label: 'RAG Knowledge Search', icon: 'fas fa-search', detail: 'Retrieved 3 documentation chunks' },
      { id: 4, label: 'Resolution & Reply', icon: 'fas fa-reply', detail: 'Drafted tailored resolution code sample' },
    ],
    logs: [
      { step: 1, message: 'Received Zendesk Ticket #10492 from enterprise account' },
      { step: 2, message: 'Sentiment analysis score: -0.2 (Neutral-Frustrated) | Priority: High' },
      { step: 3, message: 'Executing Vector Search over API docs... Top match: "Rate Limiting & Exponential Backoff"' },
      { step: 4, message: 'Generated code snippet with exponential backoff strategy' },
      { step: 4, message: 'Dispatched resolution draft to support queue' },
      { step: 4, message: 'Workflow completed successfully in 280ms.' },
    ]
  }
];

const AutomationPlayground = ({ importedWorkflow }) => {
  const [selectedTemplate, setSelectedTemplate] = useState(WORKFLOW_TEMPLATES[0]);
  const [customInput, setCustomInput] = useState(WORKFLOW_TEMPLATES[0].defaultInput);
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [visibleLogs, setVisibleLogs] = useState([]);
  const [executionSpeed, setExecutionSpeed] = useState(1);
  const logContainerRef = useRef(null);

  // If external n8n workflow imported from WorkflowCatalog
  useEffect(() => {
    if (importedWorkflow) {
      const formattedNodes = (importedWorkflow.nodes || []).slice(0, 4).map((n, idx) => ({
        id: idx + 1,
        label: n.name,
        icon: n.name.toLowerCase().includes('webhook') ? 'fas fa-bolt' :
              (n.name.toLowerCase().includes('agent') || n.name.toLowerCase().includes('ai') ? 'fas fa-brain' : 'fas fa-database'),
        detail: `Type: ${n.type}`
      }));

      const formattedTemplate = {
        id: importedWorkflow.id,
        title: importedWorkflow.title,
        badge: importedWorkflow.category,
        icon: 'fas fa-cubes',
        description: `Imported from repo ${importedWorkflow.source_repo}`,
        defaultInput: `Executing imported n8n template [${importedWorkflow.title}] with ${importedWorkflow.node_count} nodes...`,
        nodes: formattedNodes.length > 0 ? formattedNodes : WORKFLOW_TEMPLATES[0].nodes,
        logs: [
          { step: 1, message: `Loaded n8n schema from ${importedWorkflow.source_repo}` },
          { step: 2, message: `Sanitized API tokens & mapped ${importedWorkflow.node_count} nodes to Xennials engine` },
          { step: 3, message: 'Executing test payload sequence through node graph...' },
          { step: 4, message: 'Imported workflow execution completed in 415ms.' }
        ]
      };

      setSelectedTemplate(formattedTemplate);
    }
  }, [importedWorkflow]);

  useEffect(() => {
    setCustomInput(selectedTemplate.defaultInput);
    setCurrentStep(0);
    setVisibleLogs([]);
    setIsRunning(false);
  }, [selectedTemplate]);

  const handleRunWorkflow = () => {
    if (isRunning) return;
    setIsRunning(true);
    setCurrentStep(1);
    setVisibleLogs([]);

    const baseDelay = 700 / executionSpeed;
    let stepIndex = 1;

    const interval = setInterval(() => {
      if (stepIndex <= selectedTemplate.nodes.length) {
        setCurrentStep(stepIndex);
        
        const stepLogs = selectedTemplate.logs.filter(l => l.step === stepIndex);
        setVisibleLogs(prev => [...prev, ...stepLogs]);

        stepIndex++;
      } else {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, baseDelay);
  };

  const handleReset = () => {
    setIsRunning(false);
    setCurrentStep(0);
    setVisibleLogs([]);
  };

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [visibleLogs]);

  return (
    <section className={styles.playgroundSection} id="playground">
      <div className="container">
        <div className={styles.sectionHeader}>
          <span className={styles.badge}>
            <i className="fas fa-play-circle"></i> Interactive Sandbox
          </span>
          <h2 className={styles.heading}>Test AI Automation Live</h2>
          <p className={styles.subheading}>
            Select an enterprise workflow template below or import open-source n8n schemas to experience Xennials' real-time automation engine in action.
          </p>
        </div>

        {/* Workflow Template Selector */}
        <div className={styles.templateGrid}>
          {WORKFLOW_TEMPLATES.map(template => (
            <button
              key={template.id}
              className={`${styles.templateCard} ${selectedTemplate.id === template.id ? styles.activeTemplate : ''}`}
              onClick={() => setSelectedTemplate(template)}
            >
              <div className={styles.templateHeader}>
                <i className={`${template.icon} ${styles.templateIcon}`}></i>
                <span className={styles.templateBadge}>{template.badge}</span>
              </div>
              <h3 className={styles.templateTitle}>{template.title}</h3>
              <p className={styles.templateDesc}>{template.description}</p>
            </button>
          ))}
        </div>

        {/* Playground Console Interface */}
        <div className={styles.consoleWindow}>
          <div className={styles.consoleHeader}>
            <div className={styles.windowControls}>
              <span className={`${styles.dot} ${styles.red}`}></span>
              <span className={`${styles.dot} ${styles.yellow}`}></span>
              <span className={`${styles.dot} ${styles.green}`}></span>
              <span className={styles.windowTitle}>XENNIALS_AUTOMATION_RUNNER v3.8 — [{selectedTemplate.title}]</span>
            </div>

            <div className={styles.speedControls}>
              <span className={styles.speedLabel}>Speed:</span>
              {[1, 2, 3].map(speed => (
                <button
                  key={speed}
                  className={`${styles.speedBtn} ${executionSpeed === speed ? styles.activeSpeed : ''}`}
                  onClick={() => setExecutionSpeed(speed)}
                >
                  {speed}x
                </button>
              ))}
            </div>
          </div>

          <div className={styles.consoleBody}>
            {/* Input & Action Panel */}
            <div className={styles.inputPanel}>
              <label className={styles.inputLabel}>
                <i className="fas fa-terminal"></i> Workflow Payload Input:
              </label>
              <textarea
                className={styles.textArea}
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                rows={3}
                disabled={isRunning}
              />

              <div className={styles.actionRow}>
                <button
                  className={`${styles.runBtn} ${isRunning ? styles.btnDisabled : ''}`}
                  onClick={handleRunWorkflow}
                  disabled={isRunning}
                >
                  {isRunning ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i> Executing Swarm...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-bolt"></i> Run Automation Swarm
                    </>
                  )}
                </button>

                <button
                  className={styles.resetBtn}
                  onClick={handleReset}
                  disabled={isRunning}
                >
                  <i className="fas fa-undo"></i> Reset Sandbox
                </button>
              </div>
            </div>

            {/* Visual Node Execution Graph */}
            <div className={styles.nodeSection}>
              <h4 className={styles.nodeSectionTitle}>
                <i className="fas fa-network-wired"></i> Live Node Pipeline Status
              </h4>
              <div className={styles.nodeGrid}>
                {selectedTemplate.nodes.map((node) => {
                  const isCompleted = currentStep > node.id;
                  const isCurrent = currentStep === node.id;
                  return (
                    <div
                      key={node.id}
                      className={`${styles.nodeCard} ${isCompleted ? styles.nodeCompleted : ''} ${isCurrent ? styles.nodeActive : ''}`}
                    >
                      <div className={styles.nodeHeader}>
                        <i className={node.icon}></i>
                        <span className={styles.nodeStep}>Node #{node.id}</span>
                      </div>
                      <div className={styles.nodeLabel}>{node.label}</div>
                      <div className={styles.nodeDetail}>{node.detail}</div>

                      <div className={styles.nodeStatus}>
                        {isCompleted && <span className={styles.statusSuccess}><i className="fas fa-check-circle"></i> Complete</span>}
                        {isCurrent && <span className={styles.statusProcessing}><i className="fas fa-circle-notch fa-spin"></i> Processing...</span>}
                        {!isCompleted && !isCurrent && <span className={styles.statusPending}>Idle</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Terminal Console Output */}
            <div className={styles.terminalSection}>
              <div className={styles.terminalHeader}>
                <span><i className="fas fa-code"></i> Execution Logs Output</span>
                <span className={styles.logCount}>{visibleLogs.length} events logged</span>
              </div>
              <div className={styles.terminalLogs} ref={logContainerRef}>
                {visibleLogs.length === 0 ? (
                  <div className={styles.emptyLogs}>
                    Click <strong>"Run Automation Swarm"</strong> to initiate real-time pipeline execution...
                  </div>
                ) : (
                  visibleLogs.map((log, i) => (
                    <div key={i} className={styles.logLine}>
                      <span className={styles.logTime}>[{new Date().toLocaleTimeString()}]</span>
                      <span className={styles.logTag}>[STEP {log.step}]</span>
                      <span className={styles.logMsg}>{log.message}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AutomationPlayground;

