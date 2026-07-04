// PredictionForm.jsx
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { PredictionsAPI } from '../services/api'; // ✅ Changed from AppAPI to PredictionsAPI
import './css/predictionForm.css';

function PredictionForm() {
  const [formData, setFormData] = useState({
    ticker: 'AAPL',
    trade_type: 'BUY',
    quantity: 100,
    entry_price: 165,
    exit_price: 175,
    holding_time: 10,
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const navigate = useNavigate();
  const abortControllerRef = useRef(null);

  // Secure session ID generation
  useEffect(() => {
    if (!localStorage.getItem('anonymous_session_id')) {
      const sessionId = crypto.randomUUID
        ? crypto.randomUUID()
        : 'anon_' + Math.random().toString(36).substring(2, 15);
      localStorage.setItem('anonymous_session_id', sessionId);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGetPrediction = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Cancel previous pending request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const sessionId = localStorage.getItem('anonymous_session_id');
    const token = localStorage.getItem('access_token');

    try {
      const payload = {
        ticker: formData.ticker.toUpperCase().trim(),
        trade_type: formData.trade_type.toLowerCase(),
        quantity: parseFloat(formData.quantity),
        entry_price: parseFloat(formData.entry_price),
        exit_price: parseFloat(formData.exit_price),
        holding_time: parseFloat(formData.holding_time),
      };

      // ✅ Use correct endpoint: /trade-input/ (authenticated) or /anonymous/predict/ (no auth)
      if (token) {
        // Authenticated user - use PredictionsAPI
        const response = await PredictionsAPI.post('/trade-input/', payload, {
          signal: controller.signal,
        });

        navigate('/result', {
          state: {
            prediction: response.data.prediction,
            trade_input: response.data.trade_input,
            subscription: response.data.subscription,
          },
        });
      } else {
        // Anonymous user - include session_id and use anonymous endpoint
        const response = await PredictionsAPI.post('/anonymous/predict/', {
          ...payload,
          anonymous_session_id: sessionId,
        }, {
          signal: controller.signal,
          // No auth header for anonymous
          headers: { Authorization: undefined }
        });

        navigate('/result', {
          state: {
            prediction: response.data.prediction,
            session_id: response.data.session_id,
          },
        });
      }
    } catch (err) {
      if (err.name === 'CanceledError') return; // ignore aborted requests
      
      if (err.response?.status === 402) {
        setError('Payment required. Please subscribe or purchase tokens.');
        setShowQRModal(true);
      } else if (err.response?.status === 429) {
        setError('Prediction limit reached for this month.');
      } else if (err.response?.status === 503) {
        setError('Prediction service temporarily unavailable. Please try again.');
      } else {
        const errorMsg = err.response?.data?.error || 'Prediction failed';
        setError(typeof errorMsg === 'object' ? JSON.stringify(errorMsg) : errorMsg);
      }
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return (
    <div className="prediction-form">
      <h2 className="form-title">Predict Stock</h2>
      <p>
        Get AI-powered predictions with risk scores, recommendations, and simulated P&L.
      </p>

      {error && <div className="form-error">{error}</div>}
      {loading && <div className="form-loading">Getting prediction...</div>}

      <form onSubmit={handleGetPrediction} className="form-body">
        <div className="form-group">
          <label>Ticker</label>
          <input
            type="text"
            name="ticker"
            value={formData.ticker}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Trade Type</label>
          <select
            name="trade_type"
            value={formData.trade_type}
            onChange={handleChange}
            required
          >
            <option value="BUY">Buy</option>
            <option value="SELL">Sell</option>
          </select>
        </div>

        <div className="form-group">
          <label>Quantity</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            min="0.01"
            step="0.01"
            required
          />
        </div>

        <div className="form-group">
          <label>Entry Price ($)</label>
          <input
            type="number"
            name="entry_price"
            value={formData.entry_price}
            onChange={handleChange}
            min="0.01"
            step="0.01"
            required
          />
        </div>

        <div className="form-group">
          <label>Exit Price ($)</label>
          <input
            type="number"
            name="exit_price"
            value={formData.exit_price}
            onChange={handleChange}
            min="0.01"
            step="0.01"
            required
          />
        </div>

        <div className="form-group">
          <label>Holding Time (days)</label>
          <input
            type="number"
            name="holding_time"
            value={formData.holding_time}
            onChange={handleChange}
            min="1"
            required
          />
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Analyzing...' : 'Get Prediction'}
        </button>
      </form>

      {/* Payment QR Modal – shown only when 402 error occurs */}
      {showQRModal && (
        <div className="qr-modal">
          <p>Please subscribe to continue using AI predictions.</p>
          <button onClick={() => setShowQRModal(false)}>Close</button>
        </div>
      )}
    </div>
  );
}

export default PredictionForm;