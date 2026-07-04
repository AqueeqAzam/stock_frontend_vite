// pages/NewsFeed.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react'
import { AnalysisAPI } from '../services/api';
import './css/news.css';


function NewsFeed({ ticker: initialTicker = 'AAPL' }) {
  const [ticker, setTicker] = useState(initialTicker);
  const [searchInput, setSearchInput] = useState(initialTicker);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false); // Start false, only load on mount
  const [error, setError] = useState(null);
  const [lastFetchTime, setLastFetchTime] = useState(null);
  
  const debounceRef = useRef(null);
  const isFirstRender = useRef(true);
  const fetchInProgress = useRef(false);

  const popularTickers = ['AAPL', 'TSLA', 'GOOGL', 'MSFT', 'NVDA', 'AMZN', 'META', 'RELIANCE.NS'];

  // Fetch news function
  const fetchNews = useCallback(async (tickerSymbol) => {
    if (!tickerSymbol || fetchInProgress.current) return;
    
    fetchInProgress.current = true;
    setLoading(true);
    setError(null);
    
    try {
      // Use the new API function
      const response = await getStockNews(tickerSymbol);
      const data = response.data;
      
      // Handle new response format {success, data, total}
      const articles = data?.data || (Array.isArray(data) ? data : []);
      setNews(articles);
      setLastFetchTime(new Date());
      
    } catch (err) {
      console.error("Failed to fetch news:", err);
      
      if (err.response?.status === 429) {
        setError('Rate limit reached. Please wait 30 seconds before trying another ticker.');
        // Use cached/mock data as fallback
        setNews(getMockNews(tickerSymbol));
      } else if (err.response?.status === 404) {
        setError(`No news found for ${tickerSymbol}`);
      } else if (err.code === 'ERR_CANCELED') {
        // Request was cancelled, ignore
      } else {
        setError('Could not load news. Using sample data.');
        setNews(getMockNews(tickerSymbol));
      }
    } finally {
      setLoading(false);
      fetchInProgress.current = false;
    }
  }, []);

  // Fetch on mount and when ticker changes (with debounce)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      fetchNews(initialTicker);
      return;
    }
    
    if (ticker) {
      fetchNews(ticker);
    }
  }, [ticker, fetchNews]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  // Debounced search handler
  const handleSearchChange = (e) => {
    const value = e.target.value.toUpperCase().slice(0, 10); // Limit to 10 chars
    setSearchInput(value);
    
    if (debounceRef.current) clearTimeout(debounceRef.current);
    
    debounceRef.current = setTimeout(() => {
      const trimmed = value.trim();
      if (trimmed && trimmed !== ticker) {
        setTicker(trimmed);
      }
    }, 1000); // 1 second debounce
  };

  // Click handler for popular tickers
  const handleTickerClick = (sym) => {
    if (sym === ticker) return; // Don't refetch same ticker
    setSearchInput(sym);
    setTicker(sym);
  };

  return (
    <div className="news-page">
      {/* Hero Section */}
      <div className="news-hero">
        <div className="news-hero-content">
          <h1>📰 Market News</h1>
          <p>Stay updated with the latest stock market news and insights</p>
        </div>
      </div>

      <div className="news-container">
        {/* Ticker Search */}
        <div className="news-search-section">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              value={searchInput}
              onChange={handleSearchChange}
              placeholder="Search stock ticker (e.g., AAPL, TSLA)..."
              className="search-input"
              maxLength={10}
            />
          </div>

          {/* Popular Tickers */}
          <div className="popular-tickers">
            <span className="popular-label">Popular:</span>
            <div className="ticker-chips">
              {popularTickers.map((sym) => (
                <button
                  key={sym}
                  onClick={() => handleTickerClick(sym)}
                  className={`ticker-chip ${ticker === sym ? 'active' : ''}`}
                  disabled={loading}
                >
                  {sym}
                </button>
              ))}
            </div>
          </div>
          
          {/* Last fetch time */}
          {lastFetchTime && (
            <div className="fetch-info">
              Last updated: {lastFetchTime.toLocaleTimeString()}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="news-content">
          {loading && (
            <div className="news-loading">
              <div className="loading-spinner"></div>
              <p>Fetching latest news for <strong>{ticker}</strong>...</p>
            </div>
          )}

          {error && (
            <div className="news-error">
              <span className="error-icon">⚠️</span>
              <div>
                <strong>Notice</strong>
                <p>{error}</p>
              </div>
            </div>
          )}

          {!loading && news.length === 0 && !error && (
            <div className="news-empty">
              <span className="empty-icon">📭</span>
              <h3>No News Found</h3>
              <p>No recent news articles for <strong>{ticker}</strong>. Try another ticker.</p>
            </div>
          )}

          {!loading && news.length > 0 && (
            <>
              <div className="news-header">
                <h2>Latest News for {ticker}</h2>
                <span className="news-count">{news.length} articles</span>
              </div>
              <div className="news-grid">
                {news.slice(0, 12).map((item, index) => (
                  <article key={index} className="news-card">
                    <div className="news-card-badge">
                      {item.source || 'News'}
                    </div>
                    <div className="news-card-content">
                      <h3 className="news-title">
                        <a href={item.url || '#'} target="_blank" rel="noopener noreferrer">
                          {item.headline || item.title || 'Untitled'}
                        </a>
                      </h3>
                      <p className="news-summary">
                        {item.summary || item.description || 'Click to read full article...'}
                      </p>
                      <div className="news-footer">
                        <span className="news-datetime">
                          {item.datetime ? getTimeAgo(item.datetime) : 'Recently'}
                        </span>
                        <a href={item.url || '#'} target="_blank" rel="noopener noreferrer" className="read-more">
                          Read More →
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Mock news fallback
function getMockNews(ticker) {
  return [
    {
      title: `${ticker} Reports Strong Quarterly Earnings`,
      headline: `${ticker} Reports Strong Quarterly Earnings`,
      url: '#',
      summary: 'Better than expected results beat analyst forecasts...',
      source: 'Reuters',
      datetime: Date.now() / 1000,
    },
    {
      title: `Analysts Upgrade ${ticker} Rating`,
      headline: `Analysts Upgrade ${ticker} Rating`,
      url: '#',
      summary: 'Price target raised by major investment banks...',
      source: 'Bloomberg',
      datetime: Date.now() / 1000 - 3600,
    },
    {
      title: `${ticker} Announces New Product Launch`,
      headline: `${ticker} Announces New Product Launch`,
      url: '#',
      summary: 'Innovation continues to drive growth...',
      source: 'CNBC',
      datetime: Date.now() / 1000 - 7200,
    },
    {
      title: `${ticker} Expands Global Operations`,
      headline: `${ticker} Expands Global Operations`,
      url: '#',
      summary: 'Company announces expansion into emerging markets...',
      source: 'Financial Times',
      datetime: Date.now() / 1000 - 14400,
    },
    {
      title: `Market Analysis: ${ticker} Technical Outlook`,
      headline: `Market Analysis: ${ticker} Technical Outlook`,
      url: '#',
      summary: 'Technical indicators suggest bullish momentum...',
      source: 'MarketWatch',
      datetime: Date.now() / 1000 - 21600,
    },
    {
      title: `Investors Eye ${ticker} After Strong Performance`,
      headline: `Investors Eye ${ticker} After Strong Performance`,
      url: '#',
      summary: 'Stock shows resilience amid market volatility...',
      source: 'Yahoo Finance',
      datetime: Date.now() / 1000 - 28800,
    },
  ];
}

function getTimeAgo(timestamp) {
  const now = Date.now();
  const diff = now - timestamp * 1000;
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default NewsFeed;