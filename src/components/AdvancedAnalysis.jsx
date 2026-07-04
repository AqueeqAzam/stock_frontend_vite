// components/analysis/AdvancedAnalysis.jsx
import React, { useState } from 'react';
import { analyzeAdvanced } from '../services/api';
import './css/advanced_analysis.css';

function AdvancedAnalysis() {
  const [ticker, setTicker] = useState('AAPL');
  const [holdingDays, setHoldingDays] = useState(10);
  const [nSimulations, setNSimulations] = useState(500);
  const [confidenceLevel, setConfidenceLevel] = useState(0.95);
  const [aiWeight, setAiWeight] = useState(0.6);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);
    setError(null);
    setLoading(true);

    try {
      const payload = {
        ticker: ticker.toUpperCase().trim(),
        holding_days: parseInt(holdingDays) || 10,
        n_simulations: parseInt(nSimulations) || 500,
        confidence_level: parseFloat(confidenceLevel) || 0.95,
        ai_weight: parseFloat(aiWeight) || 0.6,
      };

      const response = await analyzeAdvanced(payload);
      console.log('Advanced Analysis:', response.data);
      setResult(response.data);
    } catch (err) {
      console.error('Advanced Analysis Error:', err);
      setError(err.response?.data?.error || err.message || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const quickPick = (symbol) => setTicker(symbol);

  const getRecStyle = (rec) => {
    const styles = {
      'STRONG BUY': { bg: '#00b894', color: 'white', icon: '🚀' },
      'BUY': { bg: '#00cec9', color: 'white', icon: '📈' },
      'HOLD': { bg: '#fdcb6e', color: '#333', icon: '⏸️' },
      'SELL': { bg: '#e17055', color: 'white', icon: '📉' },
      'STRONG SELL': { bg: '#d63031', color: 'white', icon: '🔻' },
    };
    return styles[rec] || { bg: '#dfe6e9', color: '#333', icon: '❓' };
  };

  const formatCurrency = (val, curr = 'USD') => {
    if (val === null || val === undefined) return 'N/A';
    return `$${val.toFixed(2)} ${curr}`;
  };

  const formatPercent = (val) => {
    if (val === null || val === undefined) return 'N/A';
    return `${(val * 100).toFixed(1)}%`;
  };

  return (
    <div className="analysis-section advanced">
      <div className="tier-badge enterprise">
        <span>🏆 ENTERPRISE TIER</span>
        <span className="tier-desc">AI + Monte Carlo + Risk Analytics</span>
      </div>

      {/* Quick Picks */}
      <div className="quick-picks">
        <span className="quick-label">Quick:</span>
        {['AAPL', 'TSLA', 'GOOGL', 'MSFT', 'NVDA', 'AMZN', 'META', 'RELIANCE.NS'].map((symbol) => (
          <button key={symbol} onClick={() => quickPick(symbol)} className="quick-btn" disabled={loading}>
            {symbol}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="analysis-form">
        <div className="form-row">
          <div className="form-group">
            <label><span className="label-icon">📊</span> Ticker</label>
            <input type="text" value={ticker} onChange={(e) => setTicker(e.target.value.toUpperCase())} required disabled={loading} placeholder="AAPL" />
          </div>
          <div className="form-group">
            <label><span className="label-icon">📅</span> Holding Days</label>
            <input type="number" min="1" max="365" value={holdingDays} onChange={(e) => setHoldingDays(e.target.value)} disabled={loading} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label><span className="label-icon">🎲</span> Monte Carlo Sims</label>
            <input type="number" min="100" max="10000" step="100" value={nSimulations} onChange={(e) => setNSimulations(e.target.value)} disabled={loading} />
          </div>
          <div className="form-group">
            <label><span className="label-icon">🎯</span> Confidence Level</label>
            <input type="number" step="0.01" min="0.5" max="0.99" value={confidenceLevel} onChange={(e) => setConfidenceLevel(e.target.value)} disabled={loading} />
          </div>
        </div>

        <div className="form-group">
          <label><span className="label-icon">🤖</span> AI Weight ({(aiWeight * 100).toFixed(0)}%)</label>
          <input type="range" min="0" max="1" step="0.05" value={aiWeight} onChange={(e) => setAiWeight(parseFloat(e.target.value))} disabled={loading} className="range-input" />
          <div className="range-labels">
            <span>Technical Only</span>
            <span>Balanced</span>
            <span>AI Heavy</span>
          </div>
        </div>

        <button type="submit" disabled={loading} className="submit-btn enterprise-btn">
          {loading ? (
            <><span className="spinner-small"></span>Running AI Models & Simulations...</>
          ) : (
            <><span className="btn-icon">🤖</span>Run Advanced AI Analysis</>
          )}
        </button>
      </form>

      {error && <div className="error-message"><span>❌</span> {error}</div>}

      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Running {nSimulations} Monte Carlo simulations...</p>
          <p className="loading-sub">AI prediction, risk metrics, regime analysis</p>
        </div>
      )}

      {result && result.success && (
        <div className="results-container animate-in">
          
          {/* Header */}
          <div className="analysis-header">
            <div className="header-info">
              <h2>{result.data?.metadata?.ticker}</h2>
              <span className="sector-badge">{result.data?.metadata?.sector}</span>
              <span className="regime-badge">{result.data?.metadata?.market_regime}</span>
              {result.data?.metadata?.is_indian_market && <span className="flag-badge">🇮🇳</span>}
            </div>
          </div>

          {/* Recommendation */}
          {(() => {
            const style = getRecStyle(result.data?.recommendation?.final);
            return (
              <div className="recommendation-card" style={{ background: style.bg, color: style.color }}>
                <div className="rec-header">
                  <div>
                    <span className="rec-label">FINAL RECOMMENDATION</span>
                    <span className="rec-score">Score: {result.data?.recommendation?.normalized_score?.toFixed(3)}</span>
                  </div>
                  <span className="rec-action">{style.icon} {result.data?.recommendation?.final}</span>
                </div>
              </div>
            );
          })()}

          {/* Chart */}
          {(result.plot || result.plot_base64) && (
            <div className="chart-container">
              <h3>🤖 Advanced Analysis Dashboard</h3>
              <img src={`data:image/png;base64,${result.plot || result.plot_base64}`} alt="Advanced Analysis" className="chart-image" />
              
            </div>
          )}

          {/* Market Data */}
          <div className="metrics-container">
            <h3>📈 Market Data</h3>
            <div className="metrics-grid">
              <div className="metric-card"><span className="metric-label">Current Price</span><span className="metric-value">{formatCurrency(result.data?.market_data?.latest_price, result.data?.metadata?.currency)}</span></div>
              <div className="metric-card"><span className="metric-label">SMA 20</span><span className="metric-value">{formatCurrency(result.data?.market_data?.sma_20)}</span></div>
              <div className="metric-card"><span className="metric-label">SMA 50</span><span className="metric-value">{formatCurrency(result.data?.market_data?.sma_50)}</span></div>
              <div className="metric-card highlight"><span className="metric-label">RSI (14)</span><span className={`metric-value ${result.data?.market_data?.rsi_14 > 70 ? 'overbought' : result.data?.market_data?.rsi_14 < 30 ? 'oversold' : ''}`}>{result.data?.market_data?.rsi_14?.toFixed(1)}</span></div>
              <div className="metric-card"><span className="metric-label">Volatility (Ann.)</span><span className="metric-value">{formatPercent(result.data?.market_data?.volatility_annual)}</span></div>
              <div className="metric-card"><span className="metric-label">Volume Ratio</span><span className="metric-value">{result.data?.market_data?.volume_ratio?.toFixed(2)}x</span></div>
            </div>
          </div>

          {/* AI Prediction */}
          {result.data?.ai_prediction && (
            <div className="ai-section">
              <h3>🤖 AI Prediction</h3>
              <div className="metrics-grid">
                <div className="metric-card ai-card">
                  <span className="metric-label">AI Recommendation</span>
                  <span className="metric-value">{result.data.ai_prediction.recommendation}</span>
                </div>
                <div className="metric-card ai-card">
                  <span className="metric-label">Confidence</span>
                  <span className="metric-value">{(result.data.ai_prediction.confidence * 100).toFixed(0)}%</span>
                </div>
                <div className="metric-card ai-card">
                  <span className="metric-label">Predicted Price</span>
                  <span className="metric-value">{formatCurrency(result.data.ai_prediction.predicted_price)}</span>
                </div>
                <div className="metric-card ai-card">
                  <span className="metric-label">Risk Score</span>
                  <span className="metric-value">{result.data.ai_prediction.risk_score?.toFixed(2)}</span>
                </div>
              </div>
              
              {/* Feature Importance */}
              <div className="feature-importance">
                <h4>Feature Importance</h4>
                {Object.entries(result.data.ai_prediction.feature_importance || {}).map(([key, val]) => (
                  <div key={key} className="feature-bar">
                    <span className="feature-label">{key}</span>
                    <div className="feature-track">
                      <div className="feature-fill" style={{ width: `${(val * 100).toFixed(0)}%` }}></div>
                    </div>
                    <span className="feature-value">{(val * 100).toFixed(0)}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Risk Metrics */}
          <div className="metrics-container">
            <h3>⚠️ Risk Metrics</h3>
            <div className="metrics-grid">
              <div className="metric-card risk"><span className="metric-label">VaR (1d, {(result.data?.risk_metrics?.var_1d && confidenceLevel * 100)?.toFixed(0)}%)</span><span className="metric-value">{formatCurrency(result.data?.risk_metrics?.var_1d)}</span></div>
              <div className="metric-card risk"><span className="metric-label">CVaR (1d)</span><span className="metric-value">{formatCurrency(result.data?.risk_metrics?.cvar_1d)}</span></div>
              <div className="metric-card"><span className="metric-label">Sharpe Ratio</span><span className="metric-value">{result.data?.risk_metrics?.sharpe_ratio?.toFixed(2)}</span></div>
              <div className="metric-card"><span className="metric-label">Sortino Ratio</span><span className="metric-value">{result.data?.risk_metrics?.sortino_ratio?.toFixed(2)}</span></div>
            </div>
          </div>

          {/* Monte Carlo */}
          {result.data?.monte_carlo && (
            <div className="mc-section">
              <h3>🎲 Monte Carlo Simulation ({result.data.monte_carlo.simulations} runs, {result.data.monte_carlo.holding_days}d)</h3>
              <div className="metrics-grid">
                <div className="metric-card"><span className="metric-label">P5 (Worst)</span><span className="metric-value">{formatCurrency(result.data.monte_carlo.percentiles?.p5)}</span></div>
                <div className="metric-card"><span className="metric-label">P25</span><span className="metric-value">{formatCurrency(result.data.monte_carlo.percentiles?.p25)}</span></div>
                <div className="metric-card highlight"><span className="metric-label">P50 (Median)</span><span className="metric-value">{formatCurrency(result.data.monte_carlo.percentiles?.p50)}</span></div>
                <div className="metric-card"><span className="metric-label">P75</span><span className="metric-value">{formatCurrency(result.data.monte_carlo.percentiles?.p75)}</span></div>
                <div className="metric-card"><span className="metric-label">P95 (Best)</span><span className="metric-value">{formatCurrency(result.data.monte_carlo.percentiles?.p95)}</span></div>
              </div>
            </div>
          )}

          {/* Signal Breakdown */}
          <div className="signals-container">
            <h3>🔍 Signal Breakdown</h3>
            {result.data?.recommendation?.signal_breakdown?.map((signal, idx) => (
              <div key={idx} className="signal-card" style={{ borderLeftColor: signal.score > 0 ? '#00b894' : signal.score < 0 ? '#d63031' : '#fdcb6e' }}>
                <div className="signal-header">
                  <span className="signal-indicator">{signal.indicator}</span>
                  <span className="signal-score">{signal.score > 0 ? '+' : ''}{signal.score}</span>
                </div>
                <p className="signal-desc">{signal.description}</p>
              </div>
            ))}
          </div>

          {/* Debug */}
          <details className="debug-data">
            <summary>🔧 Raw Response</summary>
            <pre>{JSON.stringify(result, null, 2)}</pre>
          </details>
        </div>
      )}
    </div>
  );
}

export default AdvancedAnalysis;