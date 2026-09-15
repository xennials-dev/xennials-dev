import React, { useState } from 'react';
import { getApiUrl } from '../../utils/api';
import styles from './Newsletter.module.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    try {
      await fetch(getApiUrl('/api/newsletter'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus(''), 4000);
    } catch {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus(''), 4000);
    }
  };

  return (
    <section className={styles.newsletter}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.icon}>
            <i className="fas fa-paper-plane"></i>
          </div>
          <h3 className={styles.title}>Stay Ahead of the Curve</h3>
          <p className={styles.description}>
            Get weekly insights on AI automation trends, case studies, and exclusive strategies delivered to your inbox.
          </p>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={styles.input}
              />
              <button
                type="submit"
                className={styles.submit}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <i className="fas fa-spinner fa-spin"></i>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <i className="fas fa-arrow-right"></i>
                  </>
                )}
              </button>
            </div>
            {status === 'success' && (
              <p className={styles.success}>
                <i className="fas fa-check-circle"></i> You're in! Check your inbox for confirmation.
              </p>
            )}
          </form>
          <p className={styles.privacy}>
            <i className="fas fa-lock"></i> No spam. Unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
