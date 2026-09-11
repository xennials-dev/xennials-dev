import React, { useState } from 'react';
import importedWorkflowsData from '../../data/importedWorkflows.json';
import styles from './WorkflowCatalog.module.css';

const WorkflowCatalog = ({ onImportToSandbox }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSchema, setSelectedSchema] = useState(null);

  const categories = ['All', 'AI Agents & RAG', 'CRM Sync', 'Database & Webhooks'];

  const filteredWorkflows = importedWorkflowsData.filter(wf => {
    const matchesCategory = activeCategory === 'All' || wf.category.includes(activeCategory) || (activeCategory === 'AI Agents & RAG' && wf.category.includes('AI'));
    const matchesSearch = wf.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          wf.source_repo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (wf.description && wf.description.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section className={styles.catalogSection} id="workflows">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.badge}>
            <i className="fas fa-cubes"></i> Open-Source n8n Workflow Library
          </span>
          <h2 className={styles.heading}>Import & Execute Pre-Built Automation Workflows</h2>
          <p className={styles.subheading}>
            Browse over 40+ sanitized, production-ready n8n workflows ingested directly from top open-source automation repositories. Click any template to inspect or load into the live sandbox.
          </p>
        </div>

        {/* Filter Controls */}
        <div className={styles.controlsRow}>
          <div className={styles.searchBox}>
            <i className="fas fa-search"></i>
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search workflows by keyword (e.g., RAG, CRM, Postgres, Slack, Sentiment)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button className={styles.clearBtn} onClick={() => setSearchTerm('')}>
                <i className="fas fa-times"></i>
              </button>
            )}
          </div>

          <div className={styles.categoryPills}>
            {categories.map(cat => (
              <button
                key={cat}
                className={`${styles.categoryBtn} ${activeCategory === cat ? styles.activeCategory : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Workflow Cards Grid */}
        <div className={styles.grid}>
          {filteredWorkflows.map(wf => (
            <div key={wf.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.categoryBadge}>{wf.category}</span>
                <span className={styles.nodeCount}>
                  <i className="fas fa-network-wired"></i> {wf.node_count} Nodes
                </span>
              </div>

              <h3 className={styles.cardTitle}>{wf.title}</h3>
              
              <div className={styles.repoTag}>
                <i className="fab fa-github"></i> Source: <code>{wf.source_repo}</code>
              </div>

              {wf.description && <p className={styles.description}>{wf.description}</p>}

              {/* Node Sequence Preview */}
              <div className={styles.nodesPreview}>
                <span className={styles.previewLabel}>Pipeline Nodes:</span>
                <div className={styles.nodePills}>
                  {wf.nodes.slice(0, 4).map((node, i) => (
                    <span key={i} className={styles.nodePill}>
                      <i className="fas fa-microchip"></i> {node.name}
                    </span>
                  ))}
                  {wf.nodes.length > 4 && (
                    <span className={styles.morePill}>+{wf.nodes.length - 4} more</span>
                  )}
                </div>
              </div>

              {/* Card Actions */}
              <div className={styles.cardActions}>
                <button
                  className={styles.schemaBtn}
                  onClick={() => setSelectedSchema(wf)}
                >
                  <i className="fas fa-code"></i> Inspect Schema
                </button>

                <button
                  className={styles.importBtn}
                  onClick={() => onImportToSandbox ? onImportToSandbox(wf) : null}
                >
                  <i className="fas fa-bolt"></i> Import to Sandbox
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* JSON Schema Viewer Modal */}
      {selectedSchema && (
        <div className={styles.modalOverlay} onClick={() => setSelectedSchema(null)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={() => setSelectedSchema(null)}>
              <i className="fas fa-times"></i>
            </button>

            <div className={styles.modalHeader}>
              <span className={styles.categoryBadge}>{selectedSchema.category}</span>
              <h3 className={styles.modalTitle}>{selectedSchema.title}</h3>
              <div className={styles.modalRepo}>
                <i className="fab fa-github"></i> Repository: <code>{selectedSchema.source_repo}</code> | File: <code>{selectedSchema.file_path}</code>
              </div>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.schemaHeader}>
                <span>Sanitized n8n v1 JSON Schema (Credentials & Tokens Stripped)</span>
                <span className={styles.nodeCount}><i className="fas fa-network-wired"></i> {selectedSchema.node_count} Nodes</span>
              </div>
              <pre className={styles.jsonViewer}>
                {JSON.stringify(selectedSchema.workflow_schema, null, 2)}
              </pre>
            </div>

            <div className={styles.modalFooter}>
              <button
                className={styles.importBtn}
                onClick={() => {
                  if (onImportToSandbox) onImportToSandbox(selectedSchema);
                  setSelectedSchema(null);
                }}
              >
                <i className="fas fa-bolt"></i> Import & Execute in Sandbox
              </button>
              <button className={styles.closeModalBtn} onClick={() => setSelectedSchema(null)}>
                Close Viewer
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default WorkflowCatalog;
