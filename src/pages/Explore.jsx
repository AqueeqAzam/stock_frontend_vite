// pages/Explore.jsx
import React, { useEffect, useState } from "react";
import { searchStocks, getSectors, getSectorStocks, getTopPerformers } from "../services/api";
import "./css/explore.css";

function Explore() {
  const [activeTab, setActiveTab] = useState('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [sectors, setSectors] = useState([]);
  const [selectedSector, setSelectedSector] = useState(null);
  const [sectorStocks, setSectorStocks] = useState([]);
  const [topPerformers, setTopPerformers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch sectors and top performers on mount
  useEffect(() => {
    fetchSectors();
    fetchTopPerformers();
  }, []);

  const fetchSectors = async () => {
    try {
      const res = await getSectors();
      if (res.data.success) setSectors(res.data.data);
    } catch (err) {
      console.error("Error fetching sectors:", err);
    }
  };

  const fetchTopPerformers = async () => {
    try {
      const res = await getTopPerformers(20);
      if (res.data.success) setTopPerformers(res.data.data);
    } catch (err) {
      console.error("Error fetching top performers:", err);
    }
  };

  const handleSearch = async (e) => {
    e?.preventDefault();
    if (!searchQuery.trim() || searchQuery.length < 2) return;
    
    setLoading(true);
    setError(null);
    try {
      const res = await searchStocks(searchQuery);
      if (res.data.success) {
        setSearchResults(res.data.data);
        if (res.data.data.length === 0) {
          setError(`No stocks found for "${searchQuery}"`);
        }
      }
    } catch (err) {
      setError("Search failed. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSectorClick = async (sectorName) => {
    setSelectedSector(sectorName);
    setLoading(true);
    try {
      const res = await getSectorStocks(sectorName);
      if (res.data.success) setSectorStocks(res.data.data);
    } catch (err) {
      console.error("Error fetching sector stocks:", err);
    } finally {
      setLoading(false);
    }
  };

  const getSentimentBadge = (ratio) => {
    if (ratio > 0.7) return { text: 'Bullish', color: '#00b894' };
    if (ratio > 0.55) return { text: 'Slightly Bullish', color: '#00cec9' };
    if (ratio > 0.45) return { text: 'Neutral', color: '#fdcb6e' };
    if (ratio > 0.3) return { text: 'Bearish', color: '#e17055' };
    return { text: 'Strongly Bearish', color: '#d63031' };
  };

  return (
    <div className="explore-page">
      {/* Hero */}
      <div className="explore-hero">
        <div className="explore-hero-content">
          <h1>🧭 Explore Stocks</h1>
          <p>Discover new opportunities based on community insights and AI analysis</p>
        </div>
      </div>

      <div className="explore-container">
        {/* Tabs */}
        <div className="explore-tabs">
          <button 
            className={`tab ${activeTab === 'search' ? 'active' : ''}`} 
            onClick={() => setActiveTab('search')}
          >
            🔍 Search
          </button>
          <button 
            className={`tab ${activeTab === 'sectors' ? 'active' : ''}`} 
            onClick={() => setActiveTab('sectors')}
          >
            🗂️ Sectors
          </button>
          <button 
            className={`tab ${activeTab === 'top' ? 'active' : ''}`} 
            onClick={() => setActiveTab('top')}
          >
            🏆 Top Rated
          </button>
        </div>

        {/* Info Banner */}
        <div className="info-banner">
          <p>
            <strong>📊 Community Intelligence:</strong> Explore stocks based on real user predictions, 
            AI recommendations, and community ratings. Not live market data — it's the wisdom of the crowd.
          </p>
        </div>

        {/* ==================== SEARCH TAB ==================== */}
        {activeTab === 'search' && (
          <div className="search-section">
            <form onSubmit={handleSearch} className="search-form">
              <div className="search-box">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by company name or ticker (e.g., Apple or AAPL)..."
                  className="search-input"
                />
                <button type="submit" className="search-btn" disabled={loading}>
                  {loading ? 'Searching...' : 'Search'}
                </button>
              </div>
            </form>

            {loading && (
              <div className="loading-indicator">
                <div className="spinner"></div>
                <p>Searching...</p>
              </div>
            )}

            {error && !loading && (
              <div className="info-message">{error}</div>
            )}

            {searchResults.length > 0 && (
              <div className="search-results">
                <h3>Results ({searchResults.length})</h3>
                <div className="results-grid">
                  {searchResults.map((stock) => (
                    <div key={stock.ticker} className="stock-card">
                      <div className="stock-card-header">
                        <span className="stock-ticker">{stock.ticker}</span>
                        <span className="stock-sector">{stock.sector || 'N/A'}</span>
                      </div>
                      <h4 className="stock-name">{stock.company_name}</h4>
                      <div className="stock-details">
                        <div className="detail">
                          <span className="detail-label">Price</span>
                          <span className="detail-value">{stock.price_display || 'N/A'}</span>
                        </div>
                        <div className="detail">
                          <span className="detail-label">P/E Ratio</span>
                          <span className="detail-value">{stock.pe_ratio?.toFixed(1) || 'N/A'}</span>
                        </div>
                        <div className="detail">
                          <span className="detail-label">Rating</span>
                          <span className="detail-value">⭐ {stock.community_rating?.toFixed(1) || 'N/A'}</span>
                        </div>
                        <div className="detail">
                          <span className="detail-label">Predictions</span>
                          <span className="detail-value">{stock.prediction_count || 0}</span>
                        </div>
                      </div>
                      {stock.tags?.length > 0 && (
                        <div className="stock-tags">
                          {stock.tags.map((tag, i) => (
                            <span key={i} className="tag">{tag}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== SECTORS TAB ==================== */}
        {activeTab === 'sectors' && (
          <div className="sectors-section">
            {!selectedSector ? (
              <>
                <h2>Browse by Sector</h2>
                <div className="sectors-grid">
                  {sectors.map((sector) => (
                    <div
                      key={sector.sector}
                      className="sector-card"
                      onClick={() => handleSectorClick(sector.sector)}
                    >
                      <h3>{sector.sector}</h3>
                      <div className="sector-stats">
                        <span>{sector.ticker_count} stocks</span>
                        <span>{sector.total_predictions} predictions</span>
                      </div>
                      <div className="sector-sentiment">
                        {(() => {
                          const badge = getSentimentBadge(sector.bullish_ratio);
                          return <span style={{ color: badge.color }}>{badge.text}</span>;
                        })()}
                      </div>
                      {sector.top_stocks?.length > 0 && (
                        <div className="sector-top-stocks">
                          {sector.top_stocks.map((ticker, i) => (
                            <span key={i} className="mini-ticker">{ticker}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="sector-detail">
                <button onClick={() => setSelectedSector(null)} className="back-btn">
                  ← Back to Sectors
                </button>
                <h2>{selectedSector} Stocks</h2>
                {loading ? (
                  <div className="loading-indicator">
                    <div className="spinner"></div>
                  </div>
                ) : (
                  <div className="sector-stocks-grid">
                    {sectorStocks.map((stock) => (
                      <div key={stock.ticker} className="stock-card">
                        <div className="stock-card-header">
                          <span className="stock-ticker">{stock.ticker}</span>
                        </div>
                        <h4>{stock.company_name}</h4>
                        <p className="stock-price">{stock.price_display}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ==================== TOP RATED TAB ==================== */}
        {activeTab === 'top' && (
          <div className="top-section">
            <h2>🏆 Top Community Rated Stocks</h2>
            <p className="section-desc">Highest rated by user prediction accuracy</p>
            
            {topPerformers.length === 0 ? (
              <div className="no-data">No top performers yet. Start making predictions!</div>
            ) : (
              <div className="top-grid">
                {topPerformers.map((stock, index) => (
                  <div key={stock.ticker} className={`top-card rank-${index + 1}`}>
                    <div className="rank-badge">#{index + 1}</div>
                    <div className="top-card-body">
                      <h3>{stock.ticker}</h3>
                      <p>{stock.company_name}</p>
                      <div className="rating">
                        ⭐ {stock.community_rating?.toFixed(2)}
                      </div>
                      <div className="top-details">
                        <span>{stock.sector || 'N/A'}</span>
                        <span>{stock.prediction_count} preds</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Explore;