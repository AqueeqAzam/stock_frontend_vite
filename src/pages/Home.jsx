// pages/Home.jsx
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getTrendingStocks } from "../services/api";
import "./css/home.css";



const GridItem = ({ icon, title, description }) => (
  <div className="grid-item">
    <span className="grid-icon" aria-hidden="true">{icon}</span>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

const SectionHeader = ({ title, subtitle }) => (
  <div className="section-header">
    <h2>{title}</h2>
    <p>{subtitle}</p>
  </div>
);

function Home() {
  const navigate = useNavigate();
  const [trendingStock, setTrendingStock] = useState(null);

  // Fetch top trending stock for sample prediction
  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const res = await getTrendingStocks(1);
        if (res.data.success && res.data.data.length > 0) {
          setTrendingStock(res.data.data[0]);
        }
      } catch (err) {
        console.log("Could not fetch trending stock");
      }
    };
    fetchTrending();
  }, []);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section" role="region" aria-labelledby="hero-title">
        <div className="hero-content">
          <div className="hero-badge">🚀 AI-Powered Stock Intelligence</div>
          <h1 id="hero-title" className="hero-title">
            Invest Smarter.<br />
            <span className="hero-gradient">Profit Better.</span><br />
            Powered by AI.
          </h1>
          <p className="hero-subtitle">
            Real-time stock predictions, market trends, and AI-driven insights. 
            See what the crowd is trading, analyze with precision, and make 
            data-backed decisions — all in one platform.
          </p>
          <div className="hero-buttons">
            <button className="hero-btn primary" onClick={() => navigate("/analysis")}>
              🔍 Try Free Analysis
            </button>
            <button className="hero-btn secondary" onClick={() => navigate("/register")}>
              🚀 Get Started Free
            </button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-number">3</span>
              <span className="stat-label">Analysis Modes</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">₹6</span>
              <span className="stat-label">Per Prediction</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Real-time Data</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <SectionHeader title="How It Works" subtitle="Your journey to smarter investing in 3 steps" />
        <div className="steps-grid">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Create Account</h3>
            <p>Sign up free, verify your email, and you're ready to go.</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Choose Analysis</h3>
            <p>Starter (Free), Intermediate (₹299/mo), or Advanced (Premium) analysis.</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Get AI Insights</h3>
            <p>Receive buy/sell signals, risk scores, and price charts instantly.</p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="value-section" role="region" aria-labelledby="value-title">
        <SectionHeader
          title="Everything You Need to Trade Smart"
          subtitle="Alpha Quant delivers actionable AI-driven insights to boost your trading confidence."
        />
        <div className="value-grid">
          <GridItem icon="🤖" title="AI-Powered Signals" description="Clear Buy, Sell, or Hold recommendations from advanced ML models." />
          <GridItem icon="📊" title="Live Charts" description="Interactive price charts with target comparison and signal overlay." />
          <GridItem icon="🔥" title="Trending Stocks" description="See what the crowd is trading right now with live sentiment." />
          <GridItem icon="🔍" title="Smart Explore" description="Search by sector, rating, or company name to discover opportunities." />
          <GridItem icon="📰" title="Market News" description="Real-time news from Yahoo Finance for any ticker." />
          <GridItem icon="📈" title="Risk Assessment" description="Understand trade risks with AI-driven scores and volatility metrics." />
          <GridItem icon="💬" title="Market Mood" description="Overall market sentiment meter — Fear to Greed index." />
          <GridItem icon="🔐" title="Secure & Private" description="Your data is encrypted and never shared. No financial advice, just intelligence." />
        </div>
      </section>

      {/* Pricing Preview */}
      {/* Pricing Preview */}
      {/* Pricing Preview - All 4 Plans in One Line */}
<section className="pricing-preview">
  <SectionHeader 
    title="Choose Your Plan" 
    subtitle="Flexible options for every type of trader — from free to premium" 
  />
  
  <div className="pricing-cards">   {/* Single container for all 4 cards */}
    
    {/* Free Card */}
    <div className="pricing-card free">
      <div className="card-badge">Free Forever</div>
      <h3>Starter Analysis</h3>
      <div className="price">₹0<span>/forever</span></div>
      <ul>
        <li>✅ Price vs Target</li>
        <li>✅ Buy/Sell/Hold Signals</li>
        <li>✅ Interactive Charts</li>
        <li>✅ Trending Stocks</li>
        <li>✅ Market News</li>
        <li>❌ No RSI, SMA, Trends</li>
        <li>❌ No AI Predictions</li>
      </ul>
      <button onClick={() => navigate("/analysis")}>Start Free</button>
    </div>

    {/* Starter Plan */}
    <div className="pricing-card Starter">
      <div className="card-badge popular">Most Popular</div>
      <h3>Starter Plan</h3>
      <div className="price">₹299<span>/month</span></div>
      <ul>
        <li>✅ Everything in Free</li>
        <li><strong>📊 Analysis:</strong></li>
        <li>✅ RSI, SMA, Trend Lines</li>
        <li>✅ Multi-panel Charts</li>
        <li>✅ Volume Analysis</li>
        <li><strong>🤖 Predictions:</strong></li>
        <li>✅ 100 AI Predictions/mo</li>
        <li>✅ Prediction History</li>
      </ul>
      <button onClick={() => navigate("/register")}>Get Starter</button>
    </div>

    {/* Premium Plan */}
    <div className="pricing-card premium">
      <div className="card-badge">Best Value</div>
      <h3>Premium Plan</h3>
      <div className="price">₹2999<span>/month</span></div>
      <ul>
        <li>✅ Everything in Starter</li>
        <li><strong>📊 Analysis:</strong></li>
        <li>✅ AI + Monte Carlo</li>
        <li>✅ VaR/CVaR Risk Metrics</li>
        <li>✅ Split-Complex Bands</li>
        <li><strong>🤖 Predictions:</strong></li>
        <li>✅ 3,000 AI Predictions/mo</li>
        <li>✅ Priority Support</li>
      </ul>
      <button onClick={() => navigate("/register")}>Go Premium</button>
    </div>

    {/* Pay-As-You-Go */}
    <div className="pricing-card payg">
      <div className="card-badge">Pay As You Go</div>
      <h3>Anonymous Prediction</h3>
      <div className="price">₹6<span>/prediction</span></div>
      <ul>
        <li>✅ AI Buy/Sell Signal</li>
        <li>✅ Risk Score</li>
        <li>✅ Company Momentum</li>
        <li>✅ Market Sentiment</li>
        <li>✅ T5 Recommendation</li>
        <li>❌ No History Saved</li>
        <li>❌ No Analysis Features</li>
      </ul>
      <button onClick={() => navigate("/predict")}>Try for ₹6</button>
    </div>

  </div>

  <p className="pricing-note">
    <strong>How it works:</strong> Analysis uses math models — free or with plan.<br />
    AI Predictions use our ML pipeline — included in plans or ₹6 per prediction for anonymous users.<br />
    <strong>Best value:</strong> Starter Plan gives you both Intermediate Analysis + 100 AI Predictions for just ₹299/mo!
  </p>
</section>
      {/* Trust Section */}
      <section className="trust-section" role="region" aria-labelledby="trust-title">
        <SectionHeader title="Why Trust Alpha Quant?" subtitle="Transparent, secure, and built by traders for traders." />
        <div className="trust-grid">
          <GridItem icon="🧠" title="Transparent AI" description="Every prediction comes with clear reasoning, no black boxes." />
          <GridItem icon="🔐" title="256-bit Security" description="Enterprise-grade encryption keeps your data safe." />
          <GridItem icon="👥" title="Crowd Intelligence" description="See what real traders are doing, not just algorithms." />
          <GridItem icon="🇮🇳" title="Built in India" description="Proudly developed with cutting-edge engineering." />
          <GridItem icon="📊" title="Backtested Models" description="Our AI is validated against historical market data." />
          <GridItem icon="💡" title="No Financial Advice" description="We provide intelligence — you make the decisions." />
        </div>
      </section>

      {/* Sample Prediction - LIVE DATA */}
      <section className="sample-section" role="region" aria-labelledby="sample-title">
        <SectionHeader title="See Alpha Quant in Action" subtitle="Live trending stock right now" />
        {trendingStock ? (
          <div className="sample-prediction live">
            <div className="live-badge">🔴 LIVE</div>
            <h3>{trendingStock.ticker} — {trendingStock.company_name}</h3>
            <div className="sample-stats">
              <div className="sample-stat">
                <span className="sample-value">{trendingStock.predictions_24h}</span>
                <span className="sample-label">Predictions Today</span>
              </div>
              <div className="sample-stat">
                <span className="sample-value">{(trendingStock.buy_ratio * 100).toFixed(0)}%</span>
                <span className="sample-label">Bullish</span>
              </div>
              <div className="sample-stat">
                <span className="sample-value">{trendingStock.sentiment_label || 'Neutral'}</span>
                <span className="sample-label">Sentiment</span>
              </div>
            </div>
            <button className="sample-btn" onClick={() => navigate("/analysis")}>
              Analyze {trendingStock.ticker} Now →
            </button>
          </div>
        ) : (
          <div className="sample-prediction">
            <h3>Ready to analyze your first stock?</h3>
            <p>Enter any ticker and get AI-powered signals instantly</p>
            <button className="sample-btn" onClick={() => navigate("/analysis")}>
              Try Free Analysis →
            </button>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="cta-section" role="region" aria-labelledby="cta-title">
        <h2 id="cta-title" className="cta-title">
          Ready to Trade Smarter?
        </h2>
        <p className="cta-text">
          Join traders using Alpha Quant's AI insights. Start with free basic analysis — no credit card required.
        </p>
        <div className="cta-buttons">
          <button className="cta-btn primary" onClick={() => navigate("/register")}>
            Create Free Account
          </button>
          <button className="cta-btn secondary" onClick={() => navigate("/analysis")}>
            Try Demo Analysis
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;