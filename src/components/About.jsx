// components/About.jsx
import React from "react";
import "./css/about.css";

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="about-hero-content">
          <h1>About Alpha Quant</h1>
          <p className="hero-subtitle">
            Redefining investing by combining <strong>cutting-edge AI</strong> with real investor behavior
          </p>
        </div>
      </div>

      <div className="about-container">
        {/* Intro */}
        <div className="about-intro">
          <p>
            At <strong>Alpha Quant</strong>, we deliver personalized insights that go beyond 
            traditional charts—helping you make smarter, data-driven decisions tailored to 
            your unique strategy.
          </p>
        </div>

        {/* Who We Are */}
        <section className="about-section">
          <div className="section-icon">👥</div>
          <h2>Who We Are</h2>
          <div className="section-content">
            <p>
              We are a dedicated team of AI engineers, seasoned traders, and visionary data 
              scientists driven by one bold mission: to revolutionize how investors access and 
              act on stock market insights.
            </p>
            <p>
              Our platform is built on a foundation of fearless innovation and rigorous research. 
              Proudly developed in India, we leverage cutting-edge engineering and a user-first 
              mindset to deliver stock predictions and personalized insights that truly make a difference.
            </p>
            <div className="highlight-box">
              <span>🇮🇳</span>
              <p>Proudly built in India, serving global investors</p>
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="about-section">
          <div className="section-icon">⚡</div>
          <h2>What We Do</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI vs Human Divergence</h3>
              <p>
                We analyze critical moments when AI predictions diverge from actual user behavior, 
                revealing hidden opportunities and unseen risks.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Volatile Zones</h3>
              <p>
                Identifying price zones with significant swings, we spotlight areas of great 
                potential while emphasizing measured caution.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚠️</div>
              <h3>Loss-Leading Stocks</h3>
              <p>
                We bring to light stocks where most investors lose money, offering you a clearer 
                path to avoid common mistakes.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Power Users</h3>
              <p>
                Through deep pattern recognition, we identify behaviors of consistently successful 
                traders so you can learn from their strategies.
              </p>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="about-section philosophy">
          <div className="section-icon">🧠</div>
          <h2>Our Philosophy</h2>
          <div className="philosophy-grid">
            <div className="philosophy-item">
              <span className="phil-number">01</span>
              <p>
                True investing mastery comes from understanding your unique strengths and 
                weaknesses—recognizing where your decisions align or diverge from AI-driven insights.
              </p>
            </div>
            <div className="philosophy-item">
              <span className="phil-number">02</span>
              <p>
                Rather than chasing fleeting trends, we focus on uncovering reliable, repeatable 
                patterns rooted in rigorous data analysis.
              </p>
            </div>
            <div className="philosophy-item">
              <span className="phil-number">03</span>
              <p>
                Emotional bias is the enemy of clear judgment. Our commitment to explainable AI 
                means transparent reasoning behind every insight.
              </p>
            </div>
          </div>
          <div className="philosophy-quote">
            <em>"We don't hand out tips or predictions; we deliver deep clarity that transforms how you invest."</em>
          </div>
        </section>

        {/* Safety */}
        <section className="about-section safety">
          <div className="section-icon">🔒</div>
          <h2>Built with Safety in Mind</h2>
          <div className="safety-grid">
            <div className="safety-item">
              <span className="safety-icon">🛡️</span>
              <div>
                <strong>Encrypted & Protected</strong>
                <p>Your trading data is treated with the highest level of security.</p>
              </div>
            </div>
            <div className="safety-item">
              <span className="safety-icon">🔐</span>
              <div>
                <strong>Never Sold</strong>
                <p>We never sell, share, or misuse your personal data. Your trust is not for sale.</p>
              </div>
            </div>
            <div className="safety-item">
              <span className="safety-icon">👥</span>
              <div>
                <strong>Anonymized Insights</strong>
                <p>All insights are based on aggregated and fully anonymized data.</p>
              </div>
            </div>
            <div className="safety-item">
              <span className="safety-icon">📋</span>
              <div>
                <strong>Not Financial Advice</strong>
                <p>We offer transparent, AI-powered intelligence for informed decisions.</p>
              </div>
            </div>
          </div>
          <p className="legal-links">
            Learn more in our <a href="/privacy-policy">Privacy Policy</a> and{" "}
            <a href="/disclaimer">Disclaimer</a>.
          </p>
        </section>

        {/* Why Alpha Quant */}
        <section className="about-section why-us">
          <div className="section-icon">💎</div>
          <h2>Why Alpha Quant?</h2>
          <div className="why-grid">
            <div className="why-card">
              <span className="why-icon">🧬</span>
              <h3>AI-Driven Analysis</h3>
              <p>Advanced deep learning models processing vast market data in seconds.</p>
            </div>
            <div className="why-card">
              <span className="why-icon">👁️</span>
              <h3>Real Trade Behavior Mapping</h3>
              <p>Understand how real traders behave, spot crowd psychology, avoid common traps.</p>
            </div>
            <div className="why-card">
              <span className="why-icon">🔄</span>
              <h3>Continuous Learning Engine</h3>
              <p>Our AI evolves with the market, adapting to new patterns and trends.</p>
            </div>
            <div className="why-card">
              <span className="why-icon">🎓</span>
              <h3>Backed by Research</h3>
              <p>Years of deep research, real-world trading experience, and rigorous AI engineering.</p>
            </div>
          </div>
          <p className="why-closing">
            Whether you're just starting out or managing a portfolio,{" "}
            <strong>Alpha Quant gives you the intelligent edge</strong> to trade with confidence.
          </p>
        </section>

        {/* What's Next */}
        <section className="about-section future">
          <div className="section-icon">🚀</div>
          <h2>What's Next?</h2>
          <div className="future-timeline">
            <div className="future-item">
              <div className="future-dot"></div>
              <div className="future-content">
                <h3>Real-Time Predictive Dashboards</h3>
                <p>Instantly visualize evolving stock trends, AI forecasts, and market momentum.</p>
              </div>
            </div>
            <div className="future-item">
              <div className="future-dot"></div>
              <div className="future-content">
                <h3>Personalized Trade Scoring</h3>
                <p>Every trade rated for risk-reward, uniquely tuned to your behavior.</p>
              </div>
            </div>
            <div className="future-item">
              <div className="future-dot"></div>
              <div className="future-content">
                <h3>Clustering of User Trading Styles</h3>
                <p>Discover your trading tribe and learn from patterns within your cluster.</p>
              </div>
            </div>
            <div className="future-item">
              <div className="future-dot"></div>
              <div className="future-content">
                <h3>AI–User Feedback Loops</h3>
                <p>The more you interact, the smarter and more personalized predictions become.</p>
              </div>
            </div>
            <div className="future-item">
              <div className="future-dot highlight"></div>
              <div className="future-content">
                <h3>Next-Gen Transformer Models</h3>
                <p>High-speed, multi-threaded models delivering lightning-fast, hyper-accurate predictions at scale.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;