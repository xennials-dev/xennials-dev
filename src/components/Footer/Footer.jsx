import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { label: 'Workflow Automation', path: '/services' },
      { label: 'AI Integration', path: '/services' },
      { label: 'Process Mining', path: '/services' },
      { label: 'Custom AI Models', path: '/services' },
      { label: 'Data Pipeline', path: '/services' },
    ],
    company: [
      { label: 'About Us', path: '/about' },
      { label: 'Careers', path: '/about' },
      { label: 'Blog', path: '/about' },
      { label: 'Press Kit', path: '/about' },
      { label: 'Partners', path: '/about' },
    ],
    resources: [
      { label: 'Documentation', path: '/faq' },
      { label: 'API Reference', path: '/faq' },
      { label: 'Case Studies', path: '/about' },
      { label: 'Webinars', path: '/faq' },
      { label: 'Community', path: '/faq' },
    ],
  };

  const socialLinks = [
    { icon: 'fab fa-twitter', url: '#', label: 'Twitter' },
    { icon: 'fab fa-linkedin-in', url: '#', label: 'LinkedIn' },
    { icon: 'fab fa-github', url: '#', label: 'GitHub' },
    { icon: 'fab fa-discord', url: '#', label: 'Discord' },
    { icon: 'fab fa-youtube', url: '#', label: 'YouTube' },
  ];

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <span className={styles.logoIcon}>
                <i className="fas fa-microchip"></i>
              </span>
              <span className={styles.logoText}>xennials</span>
            </Link>
            <p className={styles.tagline}>
              AI Automation Agency — Building intelligent systems that transform how businesses operate, scale, and innovate.
            </p>
            <div className={styles.social}>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className={styles.socialLink}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>

          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <h4 className={styles.linkTitle}>Services</h4>
              <ul>
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <Link to={link.path} className={styles.link}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.linkGroup}>
              <h4 className={styles.linkTitle}>Company</h4>
              <ul>
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <Link to={link.path} className={styles.link}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.linkGroup}>
              <h4 className={styles.linkTitle}>Resources</h4>
              <ul>
                {footerLinks.resources.map((link, index) => (
                  <li key={index}>
                    <Link to={link.path} className={styles.link}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.contact}>
            <h4 className={styles.linkTitle}>Contact</h4>
            <ul className={styles.contactList}>
              <li>
                <i className="fas fa-envelope"></i>
                <a href="mailto:hello@xennials.ai">hello@xennials.ai</a>
              </li>
              <li>
                <i className="fas fa-phone"></i>
                <a href="tel:+1234567890">+1 (234) 567-890</a>
              </li>
              <li>
                <i className="fas fa-map-marker-alt"></i>
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} Xennials. All rights reserved.
          </p>
          <div className={styles.legal}>
            <a href="#" className={styles.legalLink}>Privacy Policy</a>
            <a href="#" className={styles.legalLink}>Terms of Service</a>
            <a href="#" className={styles.legalLink}>Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
