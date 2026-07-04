// components/analysis/IntermediateAnalysis.jsx
import React, { useState } from 'react';
import { analyzeIntermediate } from '../services/api';
import './css/intermediate_analysis.css';

function IntermediateAnalysis() {
  const [ticker, setTicker] = useState('AAPL');
  const [holdingDays, setHoldingDays] = useState(10);
  const [smaShort, setSmaShort] = useState(20);
  const [smaLong, setSmaLong] = useState(50);
  const [confidenceLevel, setConfidenceLevel] = useState(1.0);
  const [rsiPeriod, setRsiPeriod] = useState(14);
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
        sma_short: parseInt(smaShort) || 20,
        sma_long: parseInt(smaLong) || 50,
        confidence_level: parseFloat(confidenceLevel) || 1.0,
        rsi_period: parseInt(rsiPeriod) || 14,
      };

      const response = await analyzeIntermediate(payload);
      console.log('Intermediate Analysis:', response.data);
      setResult(response.data);

    } catch (err) {
      console.error('Intermediate Analysis Error:', err);
      setError(err.response?.data?.error || err.message || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const quickPick = (symbol) => setTicker(symbol);

  const getScoreColor = (score) => {
    if (score >= 2) return '#00b894';
    if (score === 1) return '#00cec9';
    if (score === 0) return '#fdcb6e';
    if (score === -1) return '#e17055';
    return '#d63031';
  };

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

  return (
    <div className="intermediate-analysis">
      {/* Tier Badge */}
      <div className="tier-badge premium">
        <span className="tier-icon">⭐</span>
        <div className="tier-info">
          <span className="tier-label">PREMIUM TIER</span>
          <span className="tier-desc">Technical Analysis with RSI, SMA & More</span>
        </div>
      </div>

      {/* Quick Picks */}
      <div className="quick-picks">
        <span className="quick-label">Quick Picks:</span>
        <div className="quick-buttons">
          {['AAPL', 'TSLA', 'GOOGL', 'MSFT', 'NVDA', 'AMZN', 'META'].map((symbol) => (
            <button key={symbol} onClick={() => quickPick(symbol)} className="quick-btn" disabled={loading}>
              {symbol}
            </button>
          ))}
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="analysis-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="inter-ticker">📊 Ticker</label>
            <input id="inter-ticker" type="text" value={ticker} onChange={(e) => setTicker(e.target.value.toUpperCase())} placeholder="AAPL" required disabled={loading} maxLength={10} />
          </div>
          <div className="form-group">
            <label htmlFor="holding-days">📅 Holding Days</label>
            <input id="holding-days" type="number" min="1" max="365" value={holdingDays} onChange={(e) => setHoldingDays(e.target.value)} disabled={loading} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="sma-short">📏 Short SMA</label>
            <input id="sma-short" type="number" min="5" max="100" value={smaShort} onChange={(e) => setSmaShort(e.target.value)} disabled={loading} />
          </div>
          <div className="form-group">
            <label htmlFor="sma-long">📐 Long SMA</label>
            <input id="sma-long" type="number" min="10" max="200" value={smaLong} onChange={(e) => setSmaLong(e.target.value)} disabled={loading} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="confidence">🎯 Confidence (0.1-3.0)</label>
            <input id="confidence" type="number" step="0.1" min="0.1" max="3.0" value={confidenceLevel} onChange={(e) => setConfidenceLevel(e.target.value)} disabled={loading} />
          </div>
          <div className="form-group">
            <label htmlFor="rsi-period">📊 RSI Period</label>
            <input id="rsi-period" type="number" min="2" max="50" value={rsiPeriod} onChange={(e) => setRsiPeriod(e.target.value)} disabled={loading} />
          </div>
        </div>

        <button type="submit" disabled={loading} className="submit-btn premium-btn">
          {loading ? '🔄 Running Analysis...' : '🔬 Run Intermediate Analysis'}
        </button>
      </form>

      {/* Error */}
      {error && (
        <div className="error-message">
          <span className="error-icon">❌</span>
          <div>
            <strong>Analysis Failed</strong>
            <p>{error}</p>
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Calculating technical indicators...</p>
          <p className="loading-sub">RSI, SMA crossovers, trend analysis, volume profile</p>
        </div>
      )}

      {/* Results */}
      {result && result.success && (
        <div className="results-container animate-in">
          
          {/* Header */}
          <div className="analysis-header">
            <div className="header-info">
              <h2 className="ticker-title">{result.data?.ticker}</h2>
              <span className="sector-badge">{result.data?.sector || 'N/A'}</span>
              <span className="regime-badge">{result.data?.market_regime}</span>
            </div>
            <span className="timestamp">{new Date(result.data?.timestamp).toLocaleString()}</span>
          </div>

          {/* Recommendation Card */}
          {(() => {
            const style = getRecStyle(result.data?.recommendation);
            return (
              <div className="recommendation-card" style={{ background: style.bg, color: style.color }}>
                <div className="rec-header">
                  <div>
                    <span className="rec-label">RECOMMENDATION</span>
                    <span className="rec-score">Score: {result.data?.signal_score}/{result.data?.max_score}</span>
                  </div>
                  <span className="rec-action">{style.icon} {result.data?.recommendation}</span>
                </div>
              </div>
            );
          })()}

          {/* Chart */}
         {/* ❌ OLD - Looking for plot_base64 */}


{/* ✅ NEW - Use plot */}
{result.plot && (
  <div className="chart-container">
    <h3 className="chart-title">📊 Multi-Panel Technical Chart</h3>
    <div className="chart-wrapper">
      <img
        src={`data:image/png;base64,${result.plot}`}
        alt={`${result.data?.ticker} technical chart`}
        className="chart-image"
        onError={(e) => {
          console.error('Chart failed to load');
          e.target.style.display = 'none';
          document.getElementById('chart-fallback').style.display = 'flex';
        }}
        onLoad={() => console.log('✅ Chart loaded successfully')}
      />
      <div id="chart-fallback" className="chart-fallback">
        <span>📊</span>
        <p>Chart could not be displayed</p>
      </div>
    </div>
  </div>
)}

          {/* Signal Details */}
          <div className="signals-container">
            <h3 className="section-title">🔍 Signal Breakdown</h3>
            <div className="signals-grid">
              {result.data?.signals_detail?.map((signal, idx) => (
                <div key={idx} className="signal-card" style={{ borderLeftColor: getScoreColor(signal.score) }}>
                  <div className="signal-header">
                    <span className="signal-indicator">{signal.indicator}</span>
                    <span className="signal-score" style={{ color: getScoreColor(signal.score) }}>
                      {signal.score > 0 ? '+' : ''}{signal.score}
                    </span>
                  </div>
                  <p className="signal-desc">{signal.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Metrics */}
          <div className="metrics-container">
            <h3 className="section-title">📈 Technical Metrics</h3>
            <div className="metrics-grid">
              <div className="metric-card"><span className="metric-label">Current Price</span><span className="metric-value">${result.data?.latest_price?.toFixed(2)}</span><span className="metric-sub">{result.data?.currency}</span></div>
              <div className="metric-card"><span className="metric-label">{smaShort}-Day SMA</span><span className="metric-value">${result.data?.sma_short?.toFixed(2)}</span></div>
              <div className="metric-card"><span className="metric-label">{smaLong}-Day SMA</span><span className="metric-value">${result.data?.sma_long?.toFixed(2)}</span></div>
              <div className={`metric-card highlight ${result.data?.rsi > 70 ? 'overbought' : result.data?.rsi < 30 ? 'oversold' : ''}`}><span className="metric-label">RSI ({rsiPeriod})</span><span className="metric-value">{result.data?.rsi?.toFixed(1)}</span></div>
              <div className="metric-card"><span className="metric-label">Volatility (Annual)</span><span className="metric-value">{(result.data?.volatility_annual * 100)?.toFixed(1)}%</span></div>
              <div className="metric-card"><span className="metric-label">Sharpe Ratio</span><span className="metric-value">{result.data?.sharpe_approx?.toFixed(2)}</span></div>
              <div className="metric-card"><span className="metric-label">Volume Ratio</span><span className="metric-value">{result.data?.volume_ratio?.toFixed(2)}x</span></div>
              <div className="metric-card"><span className="metric-label">Index Correlation</span><span className="metric-value">{result.data?.correlation_index !== null ? result.data?.correlation_index?.toFixed(2) : 'N/A'}</span></div>
            </div>
          </div>

          {/* Expected Price Range */}
          {result.data?.expected_range && (
            <div className="range-container">
              <h3 className="section-title">🎯 Expected Price Range ({result.data?.expected_range?.holding_days} Days)</h3>
              <div className="range-bar">
                <div className="range-item worst"><span className="range-label">Worst Case</span><span className="range-value">${result.data?.expected_range?.worst?.toFixed(2)}</span></div>
                <div className="range-item current"><span className="range-label">Current</span><span className="range-value">${result.data?.latest_price?.toFixed(2)}</span></div>
                <div className="range-item best"><span className="range-label">Best Case</span><span className="range-value">${result.data?.expected_range?.best?.toFixed(2)}</span></div>
              </div>
              <p className="range-confidence">Confidence: {(result.data?.expected_range?.confidence * 100)?.toFixed(0)}%</p>
            </div>
          )}

          {/* Trend Info */}
          <div className="trend-container">
            <h3 className="section-title">📐 Trend Analysis</h3>
            <div className="trend-metrics">
              <div className="trend-item"><span className="trend-label">Slope</span><span className={`trend-value ${result.data?.trend_slope > 0 ? 'positive' : 'negative'}`}>{result.data?.trend_slope?.toFixed(4)}</span></div>
              <div className="trend-item"><span className="trend-label">R² (Fit)</span><span className="trend-value">{result.data?.trend_r2?.toFixed(4)}</span></div>
              <div className="trend-item"><span className="trend-label">Dividend Yield</span><span className="trend-value">{result.data?.dividend_yield > 0 ? `${(result.data?.dividend_yield * 100).toFixed(2)}%` : 'N/A'}</span></div>
            </div>
          </div>

          {/* Glossary */}
          {result.data?.glossary_snippets && (
            <div className="glossary-container">
              <h3 className="section-title">📚 Key Terms</h3>
              <div className="glossary-grid">
                {Object.entries(result.data?.glossary_snippets).map(([key, value]) => (
                  <div key={key} className="glossary-item">
                    <span className="glossary-term">{key.replace(/_/g, ' ')}</span>
                    <p className="glossary-def">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Debug */}
          <details className="debug-data">
            <summary>🔧 Raw Response</summary>
            <pre className="debug-pre">{JSON.stringify(result, null, 2)}</pre>
          </details>
        </div>
      )}

      {result && !result.success && (
        <div className="error-message">
          <span className="error-icon">❌</span>
          <div>
            <strong>Analysis Failed</strong>
            <p>{result.error || 'An error occurred during analysis'}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default IntermediateAnalysis;