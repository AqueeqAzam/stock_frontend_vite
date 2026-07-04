// components/analysis/BasicAnalysis.jsx
import React, { useState } from 'react';
import { analyzeBasic } from '../services/api';
import './css/basic_analysis.css';

function BasicAnalysis() {
  const [ticker, setTicker] = useState('AAPL');
  const [targetPrice, setTargetPrice] = useState(175.5);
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
        target_price: parseFloat(targetPrice) || 0,
      };

      const response = await analyzeBasic(payload);
      console.log('Full Axios Response:', response);
      console.log('Analysis Data:', response.data);
      
      // ✅ FIX: Extract the actual data from Axios response
      setResult(response.data);

    } catch (err) {
      console.error('Basic Analysis Error:', err);
      setError(err.response?.data?.error || err.message || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="analysis-section">
      <div className="tier-badge free">FREE TIER</div>
      
      <form onSubmit={handleSubmit} className="analysis-form">
        <div className="form-group">
          <label htmlFor="basic-ticker">Ticker Symbol:</label>
          <input
            id="basic-ticker"
            type="text"
            value={ticker}
            onChange={(e) => setTicker(e.target.value.toUpperCase())}
            placeholder="e.g., AAPL"
            required
            disabled={loading}
            maxLength={10}
          />
        </div>

        <div className="form-group">
          <label htmlFor="basic-target">Target Price ($):</label>
          <input
            id="basic-target"
            type="number"
            step="0.01"
            min="0.01"
            value={targetPrice}
            onChange={(e) => setTargetPrice(e.target.value)}
            required
            disabled={loading}
            placeholder="Enter target price"
          />
        </div>

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? (
            <>
              <span className="spinner-small"></span>
              Analyzing...
            </>
          ) : (
            '🔍 Analyze Stock'
          )}
        </button>
      </form>

      {/* Error Display */}
      {error && (
        <div className="error-message">
          <span className="error-icon">❌</span>
          <span>{error}</span>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Fetching stock data and running analysis...</p>
        </div>
      )}

      {/* ✅ Results - Now using response.data properly */}
      {result && result.success && (
        <div className="results-container">
          
          {/* Recommendation Card */}
          <div className={`recommendation-card ${result.data?.recommendation?.toLowerCase()}`}>
            <div className="rec-header">
              <span className="rec-label">Recommendation</span>
              <span className="rec-action">{result.data?.recommendation}</span>
            </div>
            <p className="rec-reason">{result.data?.reason}</p>
            <p className="rec-pnl">{result.data?.pnl_text}</p>
          </div>

          {/* Chart - result.plot is directly on the data object */}
          {result.plot && (
            <div className="chart-container">
              <h3>📊 Price Analysis Chart</h3>
              <img
                src={`data:image/png;base64,${result.plot}`}
                alt={`${result.data?.ticker} price chart`}
                className="chart-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  console.error('Failed to load chart');
                }}
              />
            </div>
          )}

          {/* Metrics Grid */}
          <div className="metrics-container">
            <h3>📈 Key Metrics</h3>
            <div className="metrics-grid">
              <div className="metric-card price">
                <span className="metric-label">Current Price</span>
                <span className="metric-value">
                  {result.data?.latest_price?.toFixed(2)} <small>{result.data?.currency}</small>
                </span>
              </div>
              <div className="metric-card target">
                <span className="metric-label">Target Price</span>
                <span className="metric-value">
                  {result.data?.target?.toFixed(2)} <small>{result.data?.currency}</small>
                </span>
              </div>
              <div className="metric-card signal">
                <span className="metric-label">Signal Strength</span>
                <span className="metric-value">
                  {result.data?.signal?.toFixed(3)}
                </span>
              </div>
              <div className="metric-card ticker">
                <span className="metric-label">Ticker</span>
                <span className="metric-value">{result.data?.ticker}</span>
              </div>
            </div>
          </div>

          {/* Upgrade Banner */}
          {result.upgrade_message && (
            <div className="upgrade-banner">
              <span className="upgrade-icon">💡</span>
              <p>{result.upgrade_message}</p>
            </div>
          )}

          {/* Debug Data */}
          <details className="debug-data">
            <summary>🔧 Raw Response (Debug)</summary>
            <pre>{JSON.stringify(result, null, 2)}</pre>
          </details>
        </div>
      )}

      {/* If analysis failed */}
      {result && !result.success && (
        <div className="error-message">
          ❌ {result.error || 'Analysis failed. Please try again.'}
        </div>
      )}
    </div>
  );
}

export default BasicAnalysis;