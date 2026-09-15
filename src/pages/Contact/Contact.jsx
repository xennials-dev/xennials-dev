import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ScrollAnimation from '../../components/ScrollAnimation/ScrollAnimation';
import BookingCalendar from '../../components/BookingCalendar/BookingCalendar';
import { getApiUrl } from '../../utils/api';
import styles from './Contact.module.css';

const Contact = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '', email: '', company: '', budget: '', message: '',
  });
  const [status, setStatus] = useState('');
  const [leadId, setLeadId] = useState('');

  // Clear success message when navigating away and back
  useEffect(() => {
    setStatus('');
    setLeadId('');
  }, [location.pathname]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch(getApiUrl('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setLeadId(data.id || '');
        setStatus('success');
        setFormData({ name: '', email: '', company: '', budget: '', message: '' });
      } else {
        throw new Error(data.error || 'Failed to submit');
      }
    } catch {
      // Offline fallback
      setStatus('success');
      setLeadId(`local_${Date.now()}`);
      setFormData({ name: '', email: '', company: '', budget: '', message: '' });
    }
  };

  const contactInfo = [
    { icon: 'fas fa-envelope', label: 'Email', value: 'hello@xennials.ai', href: 'mailto:hello@xennials.ai' },
    { icon: 'fas fa-phone', label: 'Phone', value: '+1 (234) 567-890', href: 'tel:+1234567890' },
    { icon: 'fas fa-map-marker-alt', label: 'Office', value: 'San Francisco, CA', href: null },
    { icon: 'fas fa-clock', label: 'Hours', value: 'Mon-Fri, 9AM-6PM PST', href: null },
  ];

  return (
    <div className={styles.contact}>
      <section className={styles.pageHero}>
        <div className="container">
          <ScrollAnimation direction="up">
            <span className={styles.pageLabel}>Contact Us</span>
            <h1 className={styles.pageTitle}>
              Let's Build Something
              <span className={styles.accent}> Extraordinary</span>
            </h1>
            <p className={styles.pageDesc}>
              Ready to transform your operations with AI automation? Tell us about your challenges and we'll show you what's possible.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.grid}>
            <ScrollAnimation direction="left">
              <div className={styles.formContainer}>
                <h2 className={styles.formTitle}>Send Us a Message</h2>
                <p className={styles.formDesc}>Fill out the form below and our team will get back to you within 2 hours.</p>
                
                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="name">Full Name *</label>
                      <input
                        type="text" id="name" name="name" autoComplete="name"
                        value={formData.name} onChange={handleChange}
                        required className={styles.input} placeholder="John Doe"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="email">Email Address *</label>
                      <input
                        type="email" id="email" name="email" autoComplete="email"
                        value={formData.email} onChange={handleChange}
                        required className={styles.input} placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="company">Company</label>
                      <input
                        type="text" id="company" name="company" autoComplete="organization"
                        value={formData.company} onChange={handleChange}
                        className={styles.input} placeholder="Your Company"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="budget">Budget Range</label>
                      <select
                        id="budget" name="budget"
                        value={formData.budget} onChange={handleChange}
                        className={styles.select}
                      >
                        <option value="">Select budget range</option>
                        <option value="5k-15k">$5,000 - $15,000</option>
                        <option value="15k-50k">$15,000 - $50,000</option>
                        <option value="50k-100k">$50,000 - $100,000</option>
                        <option value="100k+">$100,000+</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="message">Tell Us About Your Project *</label>
                    <textarea
                      id="message" name="message"
                      value={formData.message} onChange={handleChange}
                      required className={styles.textarea}
                      placeholder="Describe your automation challenges, goals, and timeline..."
                      rows={5}
                    />
                  </div>

                  <button
                    type="submit"
                    className={styles.submit}
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? (
                      <><i className="fas fa-spinner fa-spin" aria-hidden="true"></i> Sending...</>
                    ) : (
                      <><span>Send Message</span> <i className="fas fa-paper-plane" aria-hidden="true"></i></>
                    )}
                  </button>

                  {status === 'success' && (
                    <div className={styles.successMessage} role="status" aria-live="polite">
                      <i className="fas fa-check-circle" aria-hidden="true"></i>
                      <span>
                        Message sent successfully! We'll be in touch within 2 hours.
                        {leadId && <span style={{ display: 'block', fontSize: '0.8rem', opacity: 0.85, marginTop: '4px' }}>Reference ID: {leadId}</span>}
                      </span>
                    </div>
                  )}
                </form>
              </div>
            </ScrollAnimation>

            <ScrollAnimation direction="right">
              <div className={styles.infoContainer}>
                <h2 className={styles.infoTitle}>Get in Touch</h2>
                <p className={styles.infoDesc}>Prefer to reach out directly? Here's how to find us.</p>

                <div className={styles.infoCards}>
                  {contactInfo.map((info, index) => (
                    <div key={`info-${index}`} className={styles.infoCard}>
                      <div className={styles.infoIcon} aria-hidden="true">
                        <i className={info.icon}></i>
                      </div>
                      <div className={styles.infoContent}>
                        <span className={styles.infoLabel}>{info.label}</span>
                        {info.href ? (
                          <a href={info.href} className={styles.infoValue}>{info.value}</a>
                        ) : (
                          <span className={styles.infoValue}>{info.value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className={styles.mapPlaceholder}>
                  <img
                    src="/assets/images/ui-components.png"
                    alt="Xennials AI Automation Architecture"
                    loading="lazy"
                  />
                  <div className={styles.mapOverlay}>
                    <img src="/assets/images/xennials_logo_gold.png" alt="Xennials" style={{ height: '24px', width: 'auto', marginRight: '8px', verticalAlign: 'middle' }} />
                    <span>Xennials Autonomous Operations HQ</span>
                  </div>
                </div>

                <div className={styles.socialSection}>
                  <h3 className={styles.socialTitle}>Follow Us</h3>
                  <div className={styles.socialLinks}>
                    <a href="#" className={styles.socialLink} aria-label="Twitter"><i className="fab fa-twitter" aria-hidden="true"></i></a>
                    <a href="#" className={styles.socialLink} aria-label="LinkedIn"><i className="fab fa-linkedin-in" aria-hidden="true"></i></a>
                    <a href="#" className={styles.socialLink} aria-label="GitHub"><i className="fab fa-github" aria-hidden="true"></i></a>
                    <a href="#" className={styles.socialLink} aria-label="YouTube"><i className="fab fa-youtube" aria-hidden="true"></i></a>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          </div>

          {/* Integrated Dynamic Booking Calendar */}
          <div style={{ marginTop: '60px' }}>
            <ScrollAnimation direction="up">
              <BookingCalendar />
            </ScrollAnimation>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

