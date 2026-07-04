// components/Disclaimer.jsx
import React from 'react';
import './css/disclaimer.css';

const Disclaimer = () => {
  return (
    <div className="disclaimer-page">
      {/* Hero */}
      <div className="disclaimer-hero">
        <div className="disclaimer-hero-content">
          <h1>📄 Disclaimer</h1>
          <p>Please read carefully before using Alpha Quant</p>
        </div>
      </div>

      <div className="disclaimer-container">
        <p className="disclaimer-intro">
          Welcome to <strong>Alpha Quant</strong> — an AI-powered platform for financial insights. 
          Please read the following disclaimer carefully before using our services.
        </p>

        <section className="disclaimer-section">
          <div className="section-icon">🤖</div>
          <div className="section-body">
            <h2>AI-Powered Predictions Are Not Financial Advice</h2>
            <p>
              Our platform uses advanced AI models to analyze trading patterns and market dynamics. 
              While we aim to provide useful insights, all predictions and suggestions are for 
              <strong> informational and educational purposes only</strong> and 
              <span className="highlight-red"> do not constitute financial advice, investment recommendations, or solicitation to trade.</span>
            </p>
          </div>
        </section>

        <section className="disclaimer-section">
          <div className="section-icon">📊</div>
          <div className="section-body">
            <h2>User-Generated & Aggregated Data</h2>
            <p>
              Insights like <em>Trending Stocks, Market Mood, Power Users, and Sector Performance</em> are 
              based on anonymized and aggregated user behavior data. These patterns reflect historical 
              activity and <span className="highlight-red">do not guarantee future results or predict market movements.</span>
            </p>
          </div>
        </section>

        <section className="disclaimer-section">
          <div className="section-icon">⚠️</div>
          <div className="section-body">
            <h2>No Guarantees of Accuracy</h2>
            <p>
              We make no guarantees regarding the accuracy, completeness, timeliness, or reliability of 
              our predictions, analysis, or insights.
            </p>
            <p className="highlight-red">
              Trading and investing involve significant risk of loss. Past performance does not guarantee 
              future results. Decisions made using Alpha Quant are solely your responsibility.
            </p>
          </div>
        </section>

        <section className="disclaimer-section">
          <div className="section-icon">🎓</div>
          <div className="section-body">
            <h2>Educational Purpose Only</h2>
            <p>
              Alpha Quant is designed as a <strong>learning and research tool</strong> to help users 
              understand market behavior, trading patterns, and strategy impact. It is 
              <strong> not a replacement</strong> for professional financial consultation, licensed 
              brokerage services, or certified investment advice.
            </p>
          </div>
        </section>

        <section className="disclaimer-section">
          <div className="section-icon">🔐</div>
          <div className="section-body">
            <h2>Privacy & Data Protection</h2>
            <p>
              We take your privacy seriously. All user data used to generate platform insights is 
              <strong> fully anonymized and aggregated</strong>. We never sell, share, or expose 
              individual trading data to third parties. 
              See our <a href="/privacy-policy">Privacy Policy</a> for details.
            </p>
          </div>
        </section>

        <section className="disclaimer-section">
          <div className="section-icon">🇮🇳</div>
          <div className="section-body">
            <h2>Regulatory Compliance</h2>
            <p>
              Alpha Quant is not registered with SEBI, SEC, or any other financial regulatory authority. 
              We do not offer brokerage services, portfolio management, or investment advisory services 
              as defined by applicable laws. Users are responsible for complying with their local 
              financial regulations.
            </p>
          </div>
        </section>

        <section className="disclaimer-section">
          <div className="section-icon">✅</div>
          <div className="section-body">
            <h2>Your Acknowledgment</h2>
            <p>By using Alpha Quant, you acknowledge that:</p>
            <ul className="disclaimer-list">
              <li>You understand the risks associated with trading and investing</li>
              <li>You take full responsibility for your trading decisions</li>
              <li>You will not hold Alpha Quant liable for any financial losses</li>
              <li>You agree to the terms outlined in this disclaimer</li>
              <li>You understand that AI predictions are probabilistic, not deterministic</li>
            </ul>
          </div>
        </section>

        <div className="disclaimer-footer">
          <p>Alpha Quant — Decode the Market with Intelligence.</p>
          <p className="footer-sub">Smart insights. Real signals. Better investing. Trade responsibly.</p>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;