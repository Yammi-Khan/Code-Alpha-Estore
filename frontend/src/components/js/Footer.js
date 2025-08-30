import React, { useState } from 'react';
import '../css/Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      // TODO: Send newsletter subscription to backend
      setIsSubscribed(true);
      setEmail('');
      // Reset subscription status after 3 seconds
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <h3>
                <a href="#home" className="footer-logo-link" aria-label="CodeAlpha E-Store Home">
                  🛍️ CodeAlpha
                </a>
              </h3>
              <p>Your trusted online shopping destination</p>
            </div>
            <div className="social-links" role="list" aria-label="Social media links">
              <a href="https://facebook.com" className="social-link" aria-label="Follow us on Facebook" role="listitem">
                <span aria-hidden="true">📘</span>
              </a>
              <a href="https://instagram.com" className="social-link" aria-label="Follow us on Instagram" role="listitem">
                <span aria-hidden="true">📷</span>
              </a>
              <a href="https://twitter.com" className="social-link" aria-label="Follow us on Twitter" role="listitem">
                <span aria-hidden="true">🐦</span>
              </a>
              <a href="https://linkedin.com" className="social-link" aria-label="Follow us on LinkedIn" role="listitem">
                <span aria-hidden="true">💼</span>
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <nav aria-label="Quick links">
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#products">Products</a></li>
                <li><a href="#categories">Categories</a></li>
                <li><a href="#deals">Deals</a></li>
                <li><a href="#about">About Us</a></li>
              </ul>
            </nav>
          </div>

          <div className="footer-section">
            <h4>Customer Service</h4>
            <nav aria-label="Customer service links">
              <ul className="footer-links">
                <li><a href="#contact">Contact Us</a></li>
                <li><a href="#shipping">Shipping Info</a></li>
                <li><a href="#returns">Returns</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#support">Support</a></li>
              </ul>
            </nav>
          </div>

          <div className="footer-section">
            <h4>Newsletter</h4>
            <p>Subscribe to get special offers and updates</p>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit} aria-label="Newsletter subscription">
              <div className="newsletter-input-group">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="newsletter-input"
                  value={email}
                  onChange={handleEmailChange}
                  aria-label="Email address for newsletter"
                  required
                  aria-describedby="newsletter-error"
                />
                <button 
                  type="submit" 
                  className="newsletter-btn"
                  aria-label="Subscribe to newsletter"
                  disabled={isSubscribed}
                >
                  {isSubscribed ? 'Subscribed!' : 'Subscribe'}
                </button>
              </div>
              {isSubscribed && (
                <p className="newsletter-success" role="alert">
                  Thank you for subscribing!
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 CodeAlpha E-Store. All rights reserved.</p>
            <nav className="footer-bottom-links" aria-label="Legal links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#cookies">Cookie Policy</a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
