// components/PrivacyPolicy.jsx
import React from 'react';
import './css/PrivacyPolicy.css';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-page">
      {/* Hero */}
      <div className="privacy-hero">
        <div className="privacy-hero-content">
          <h1>🔐 Privacy Policy</h1>
          <p>Your data stays safe. Your trades stay yours.</p>
        </div>
      </div>

      <div className="privacy-container">
        <p className="privacy-intro">
          At <strong>Alpha Quant</strong>, we are committed to protecting your privacy. 
          This Privacy Policy explains how we collect, use, and safeguard your data when 
          you use our platform.
        </p>

        <section className="privacy-section">
          <div className="section-icon">📦</div>
          <div className="section-body">
            <h2>What We Collect</h2>
            <ul>
              <li>Account information (email, username, name)</li>
              <li>Trade inputs and prediction data (ticker, quantity, entry/exit prices, holding time)</li>
              <li>Platform activity logs (usage frequency, features used, timestamps)</li>
              <li>Subscription and payment status (plan type, expiry — never payment details)</li>
            </ul>
          </div>
        </section>

        <section className="privacy-section">
          <div className="section-icon">🔍</div>
          <div className="section-body">
            <h2>How We Use Your Data</h2>
            <p>We use your data exclusively to:</p>
            <ul>
              <li>Deliver AI-powered predictions and risk analysis tailored to your inputs</li>
              <li>Generate anonymized, aggregated market trends (Trending Stocks, Market Mood)</li>
              <li>Improve the performance and accuracy of our machine learning models</li>
              <li>Provide customer support and platform maintenance</li>
            </ul>
          </div>
        </section>

        <section className="privacy-section highlight">
          <div className="section-icon">🔒</div>
          <div className="section-body">
            <h2>We Never Sell or Share Your Data</h2>
            <p>
              Your individual trading data is <strong>never sold, shared, or exposed</strong> to 
              third parties. We don't run ads, sell user profiles, or monetize your behavior. 
              All public-facing insights (Trends, Market Mood, Sector Performance) are derived 
              from <strong>fully anonymized and aggregated</strong> data across many users.
            </p>
          </div>
        </section>

        <section className="privacy-section">
          <div className="section-icon">🧠</div>
          <div className="section-body">
            <h2>AI-Generated Insights</h2>
            <p>
              Our insights — including stock predictions, risk scores, market sentiment, 
              and trend analysis — are generated using statistical and machine learning models. 
              These are strictly for <strong>informational and educational purposes</strong> and 
              do not constitute financial advice.
            </p>
          </div>
        </section>

        <section className="privacy-section">
          <div className="section-icon">🗑️</div>
          <div className="section-body">
            <h2>Data Deletion & Your Rights</h2>
            <p>You have full control over your data:</p>
            <ul>
              <li>Delete your account at any time from Dashboard settings</li>
              <li>Request complete data deletion by contacting support</li>
              <li>Export your prediction history (available in Basic & Premium plans)</li>
              <li>We honor all deletion requests promptly, typically within 48 hours</li>
            </ul>
          </div>
        </section>

        <section className="privacy-section">
          <div className="section-icon">🛡️</div>
          <div className="section-body">
            <h2>Security Measures</h2>
            <p>We protect your data with industry-standard security practices:</p>
            <ul>
              <li><strong>256-bit encryption</strong> for data in transit and at rest</li>
              <li><strong>JWT-based authentication</strong> with token refresh</li>
              <li><strong>Access control</strong> — your data is only visible to you</li>
              <li><strong>Regular security audits</strong> and vulnerability assessments</li>
              <li><strong>Secure infrastructure</strong> with automated backups</li>
            </ul>
          </div>
        </section>

        <section className="privacy-section">
          <div className="section-icon">🍪</div>
          <div className="section-body">
            <h2>Cookies & Tracking</h2>
            <p>
              We use minimal cookies essential for platform functionality (authentication tokens, 
              session management). We do <strong>not</strong> use third-party tracking cookies, 
              analytics trackers, or advertising pixels.
            </p>
          </div>
        </section>

        <section className="privacy-section">
          <div className="section-icon">📅</div>
          <div className="section-body">
            <h2>Changes to This Policy</h2>
            <p>
              This policy may be updated to reflect product improvements or legal requirements. 
              Significant changes will be communicated through the platform or via email. 
              Continued use of Alpha Quant after changes constitutes acceptance of the updated policy.
            </p>
            <p className="last-updated">Last updated: May 2026</p>
          </div>
        </section>

        <div className="privacy-footer">
          <p>Thank you for trusting Alpha Quant.</p>
          <p className="footer-sub">Your data stays safe. Your trades stay yours. Always.</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;