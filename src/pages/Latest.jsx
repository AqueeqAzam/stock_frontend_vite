import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './css/latest.css';

function Latest() {
  const navigate = useNavigate();
  const [ticker, setTicker] = useState('');
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setNews([]); // Clear previous news

    const apiKey = import.meta.env.VITE_FINNHUB_API_KEY;
    if (!apiKey) {
      setError('Finnhub API key is missing.');
      setLoading(false);
      return;
    }

    const formattedTicker = ticker.trim().toUpperCase();
    if (!formattedTicker) {
      setError('Please enter a valid ticker.');
      setLoading(false);
      return;
    }

    // Check cache
    const cacheKey = `news_${formattedTicker}_${new Date().toDateString()}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      setNews(JSON.parse(cached));
      setLoading(false);
      return;
    }

    try {
      // Fetch news from Finnhub
      const response = await axios.get(
        `https://finnhub.io/api/v1/company-news?symbol=${formattedTicker}&from=${new Date().toISOString().split('T')[0]}&to=${new Date().toISOString().split('T')[0]}&token=${apiKey}`
      );
      const articles = response.data.slice(0, 3); // Limit to 3 articles
      if (articles.length === 0) {
        setError(`No news found for ${formattedTicker}.`);
      } else {
        setNews(articles);
        localStorage.setItem(cacheKey, JSON.stringify(articles));
      }
      setLoading(false);
    } catch (err) {
      setError('Failed to load news. Please check the ticker or try again later.');
      setLoading(false);
      console.error('Error fetching news:', err);
    }
  };

  return (
    <div className="latest-container">
      {/* Hero Section */}
      <section>
        <div className="hero-content">
          <h1 id="hero-title" className="hero-title">
            Latest Stock News
          </h1>
          <p className="hero-subtitle">
            Enter a stock ticker (e.g., AAPL, BMW.DE) to view recent news and insights.
          </p>
          <form onSubmit={handleSubmit} className="search-form">
            <div className="form-group">
              <input
                type="text"
                value={ticker}
                onChange={(e) => setTicker(e.target.value)}
                placeholder="Enter ticker (e.g., AAPL, BMW.DE)"
                required
                className="ticker-input"
                aria-label="Stock ticker"
              />
              <button
                type="submit"
                className="search-btn"
                disabled={loading}
                aria-label="Search news"
              >
                {loading ? 'Searching...' : 'Search News'}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Loading/Error States */}
      {error && <p className="error">{error}</p>}
      {loading && (
        <div className="loading">
          <span className="loading-spinner"></span>Loading news...
        </div>
      )}

      {/* News Section */}
      <section className="news-section" role="region" aria-labelledby="news-title">
        <h2 id="news-title" className="section-title">
          News for {ticker.toUpperCase() || 'Stock'}
        </h2>
        {news.length > 0 ? (
          <div className="news-grid">
            {news.map((article, index) => (
              <div key={index} className="news-card">
                <h3>{article.headline}</h3>
                <p>{article.summary}</p>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="news-link"
                  aria-label={`Read full article: ${article.headline}`}
                >
                  Read More
                </a>
                <p className="news-meta">
                  Source: {article.source} | Date: {new Date(article.datetime * 1000).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-data">No news available. Try searching for a ticker.</p>
        )}
        {ticker && news.length > 0 && (
          <button
            className="predict-btn"
            onClick={() => navigate('/predict', { state: { ticker: ticker.toUpperCase() } })}
            aria-label={`Predict ${ticker}`}
          >
            Predict {ticker.toUpperCase()}
          </button>
        )}
      </section>
    </div>
  );
}

export default Latest;