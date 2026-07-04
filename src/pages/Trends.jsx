// pages/Trends.jsx
import React, { useEffect, useState } from "react";
import { getTrendingStocks, getMarketMood, getActivityTimeline } from "../services/api";
import "./css/trends.css";

function Trends() {
  const [trendingStocks, setTrendingStocks] = useState([]);
  const [marketMood, setMarketMood] = useState(null);
  const [activityTimeline, setActivityTimeline] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTrends = async () => {
      setLoading(true);
      setError(null);
      try {
        // ✅ Fetch trending stocks
        const stocksResponse = await fetch("http://localhost:8001/predictions/trends/stocks/");
        const stocksData = await stocksResponse.json();
        
        // ✅ Fetch market mood
        const moodResponse = await fetch("http://localhost:8001/predictions/trends/mood/");
        const moodData = await moodResponse.json();
        
        // ✅ Fetch activity timeline (last 24h)
        const activityResponse = await fetch("http://localhost:8001/predictions/trends/activity/?hours=24");
        const activityData = await activityResponse.json();

        if (stocksData.success) setTrendingStocks(stocksData.data);
        if (moodData.success) setMarketMood(moodData.data);
        if (activityData.success) setActivityTimeline(activityData.data);
      } catch (err) {
        console.error("Error fetching trends:", err);
        setError("Failed to load trends. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchTrends();
  }, []);

  // Helper functions
  const getMoodEmoji = (mood) => {
    const emojis = {
      extreme_fear: '🔴',
      fear: '🟠',
      neutral: '🟡',
      greed: '🟢',
      extreme_greed: '🟣',
    };
    return emojis[mood] || '⚪';
  };

  const getSentimentColor = (ratio) => {
    if (ratio > 0.7) return '#00b894';
    if (ratio > 0.55) return '#00cec9';
    if (ratio > 0.45) return '#fdcb6e';
    if (ratio > 0.3) return '#e17055';
    return '#d63031';
  };

  const getTrendIcon = (direction) => {
    if (direction === 'rising') return '📈';
    if (direction === 'falling') return '📉';
    return '➡️';
  };

  if (loading) {
    return (
      <div className="trends-loading">
        <div className="loading-spinner"></div>
        <p>Loading market trends...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="trends-error">
        <span>⚠️</span>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="trends-page">
      {/* Hero Section */}
      <div className="trends-hero">
        <div className="trends-hero-content">
          <h1>📊 Market Trends</h1>
          <p>See what the crowd is trading right now</p>
        </div>
      </div>

      <div className="trends-container">
        {/* Market Mood Card */}
        {marketMood && (
          <div className="mood-card">
            <div className="mood-header">
              <div className="mood-emoji">{getMoodEmoji(marketMood.mood)}</div>
              <div className="mood-info">
                <h2>Market Mood</h2>
                <span className="mood-label">{marketMood.mood_display || marketMood.mood}</span>
              </div>
            </div>
            <div className="mood-stats">
              <div className="mood-stat">
                <span className="stat-value">{marketMood.total_predictions_24h || 0}</span>
                <span className="stat-label">Predictions (24h)</span>
              </div>
              <div className="mood-stat">
                <span className="stat-value">{marketMood.active_tickers || 0}</span>
                <span className="stat-label">Active Tickers</span>
              </div>
              <div className="mood-stat">
                <span className="stat-value">{(marketMood.bullish_ratio * 100).toFixed(0)}%</span>
                <span className="stat-label">Bullish</span>
              </div>
            </div>
            {/* Unusual Activity Alerts */}
            {marketMood.unusual_spikes?.length > 0 && (
              <div className="unusual-activity">
                <h4>⚡ Unusual Activity</h4>
                {marketMood.unusual_spikes.map((spike, i) => (
                  <div key={i} className="spike-item">
                    <strong>{spike.ticker}</strong>: {spike.reason}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Trending Stocks Table */}
        <div className="trending-section">
          <h2>🔥 Trending Stocks</h2>
          <p className="section-desc">Most active stocks by prediction volume</p>
          
          <div className="trending-table-wrapper">
            <table className="trends-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Ticker</th>
                  <th>Company</th>
                  <th>24h Activity</th>
                  <th>Sentiment</th>
                  <th>Buy/Sell</th>
                  <th>Trend</th>
                </tr>
              </thead>
              <tbody>
                {trendingStocks.length > 0 ? (
                  trendingStocks.map((stock, index) => (
                    <tr key={stock.ticker} className={stock.is_hot ? 'hot-row' : ''}>
                      <td>
                        <span className="rank-badge">#{stock.rank || index + 1}</span>
                      </td>
                      <td>
                        <span className="ticker-link">{stock.ticker}</span>
                        {stock.is_hot && <span className="hot-badge">🔥</span>}
                      </td>
                      <td className="company-name">{stock.company_name || stock.ticker}</td>
                      <td>
                        <div className="activity-cell">
                          <span className="activity-count">{stock.predictions_24h || 0}</span>
                          <span className="activity-label">predictions</span>
                        </div>
                      </td>
                      <td>
                        <div className="sentiment-bar">
                          <div className="sentiment-track">
                            <div 
                              className="sentiment-fill"
                              style={{ 
                                width: `${(stock.buy_ratio || 0.5) * 100}%`,
                                backgroundColor: getSentimentColor(stock.buy_ratio)
                              }}
                            ></div>
                          </div>
                          <span className="sentiment-text">
                            {stock.sentiment_label || 'Neutral'}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="buy-sell-ratio">
                          <span className="buy-count">{stock.buy_count || 0} Buy</span>
                          <span className="separator">/</span>
                          <span className="sell-count">{stock.sell_count || 0} Sell</span>
                        </div>
                      </td>
                      <td>
                        <span className="trend-direction">
                          {getTrendIcon(stock.trend_direction)} {stock.trend_direction}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="no-data">
                      No trending stocks yet. Start making predictions to see trends!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Timeline */}
        {activityTimeline.length > 0 && (
          <div className="activity-section">
            <h2>⏱️ Activity Timeline (24h)</h2>
            <div className="timeline-chart">
              {activityTimeline.map((item, i) => (
                <div key={i} className="timeline-bar-wrapper" title={`${new Date(item.hour).toLocaleTimeString()}: ${item.prediction_count} predictions`}>
                  <div 
                    className="timeline-bar"
                    style={{ 
                      height: `${Math.max((item.prediction_count / Math.max(...activityTimeline.map(a => a.prediction_count))) * 100, 2)}%`
                    }}
                  ></div>
                  <span className="timeline-hour">
                    {new Date(item.hour).getHours()}h
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Trends;