import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler);

const FINNHUB_API_KEY = import.meta.env.VITE_FINNHUB_API_KEY;

// Verified symbols that work with Finnhub free tier
const stockOptions = [
  { label: 'Apple Inc.', value: 'AAPL' },
  { label: 'Microsoft', value: 'MSFT' },
  { label: 'Tesla', value: 'TSLA' },
  { label: 'Amazon', value: 'AMZN' },
  { label: 'Alphabet (Google)', value: 'GOOGL' },
  { label: 'Nvidia', value: 'NVDA' },
  { label: 'Meta Platforms', value: 'META' },
  { label: 'Netflix', value: 'NFLX' },
  { label: 'AMD', value: 'AMD' },
  { label: 'Intel', value: 'INTC' },
];

function LiveChart() {
  const [symbol, setSymbol] = useState(stockOptions[0].value);
  const [prices, setPrices] = useState([]);
  const [timestamps, setTimestamps] = useState([]);
  const [currentPrice, setCurrentPrice] = useState(null);
  const [change, setChange] = useState(null);
  const [changePercent, setChangePercent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const intervalRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError('');
    setPrices([]);
    setTimestamps([]);

    const fetchPrice = async () => {
      // ✅ Check if API key is configured
      if (!FINNHUB_API_KEY || FINNHUB_API_KEY === 'your_finnhub_api_key_here') {
        if (isMounted) {
          setError('Finnhub API key not configured. Please add VITE_FINNHUB_API_KEY to your .env file.');
          setLoading(false);
        }
        return;
      }

      try {
        const res = await axios.get(
          `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${FINNHUB_API_KEY}`
        );

        if (!isMounted) return;

        // ✅ Check for API errors
        if (res.data.error) {
          throw new Error(res.data.error);
        }

        // Validate response
        const { c, d, dp, h, l, o, pc } = res.data;
        
        if (typeof c !== 'number' || c === 0) {
          throw new Error(`No price data available for ${symbol}`);
        }

        const now = new Date().toLocaleTimeString();

        setCurrentPrice(c);
        setChange(d);
        setChangePercent(dp);
        
        setPrices(prev => {
          const newPrices = [...prev, c];
          return newPrices.slice(-30); // Keep last 30 points
        });
        
        setTimestamps(prev => {
          const newTimestamps = [...prev, now];
          return newTimestamps.slice(-30);
        });
        
        setError('');
      } catch (err) {
        console.error(`Error fetching ${symbol}:`, err);
        if (isMounted) {
          if (err.response?.status === 401) {
            setError('Invalid or expired Finnhub API key. Please check your .env file.');
          } else if (err.response?.status === 429) {
            setError('API rate limit reached. Free tier allows 60 requests/minute.');
          } else {
            setError(`Failed to load data for ${symbol}. ${err.message}`);
          }
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    // Fetch immediately
    fetchPrice();
    
    // Then every 5 seconds
    intervalRef.current = setInterval(fetchPrice, 5000);

    return () => {
      isMounted = false;
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [symbol]);

  const chartData = {
    labels: timestamps,
    datasets: [
      {
        label: `${symbol} Price`,
        data: prices,
        borderColor: change >= 0 ? '#10b981' : '#ef4444',
        backgroundColor: change >= 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: 'index',
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => `$${context.parsed.y.toFixed(2)}`,
        },
      },
    },
    scales: {
      x: { 
        display: true,
        ticks: { maxTicksLimit: 6 },
      },
      y: {
        beginAtZero: false,
        ticks: {
          callback: value => `$${value.toFixed(2)}`,
        },
      },
    },
  };

  return (
    <div className="live-chart-container">
      <div className="chart-header">
        <h2>{symbol} Live Price</h2>
        
        {currentPrice && (
          <div className="price-display">
            <span className="current-price">${currentPrice.toFixed(2)}</span>
            {change !== null && (
              <span className={`price-change ${change >= 0 ? 'positive' : 'negative'}`}>
                {change >= 0 ? '+' : ''}{change.toFixed(2)} ({changePercent?.toFixed(2)}%)
              </span>
            )}
          </div>
        )}
      </div>

      <select
        value={symbol}
        onChange={e => setSymbol(e.target.value)}
        className="stock-selector"
      >
        {stockOptions.map(stock => (
          <option key={stock.value} value={stock.value}>
            {stock.label} ({stock.value})
          </option>
        ))}
      </select>

      {loading && prices.length === 0 && (
        <div className="chart-status">Loading latest price...</div>
      )}
      
      {error && (
        <div className="chart-error">
          <p>{error}</p>
          {error.includes('API key') && (
            <small>
              Get a free API key at{' '}
              <a href="https://finnhub.io/" target="_blank" rel="noopener noreferrer">
                finnhub.io
              </a>
            </small>
          )}
        </div>
      )}
      
      {prices.length > 0 ? (
        <div className="chart-wrapper">
          <Line key={symbol} data={chartData} options={chartOptions} height={300} />
        </div>
      ) : !error && !loading && (
        <div className="chart-status">Waiting for first price data...</div>
      )}
      
      <div className="chart-info">
        <small>Updates every 5 seconds • Finnhub API (Free Tier: 60 req/min)</small>
      </div>
    </div>
  );
}

export default LiveChart;