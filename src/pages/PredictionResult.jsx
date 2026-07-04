// PredictionResult.jsx
import { useNavigate } from 'react-router-dom';
import './css/result.css';

function PredictionResult({ result }) {
  const navigate = useNavigate();

  if (!result) {
    return (
      <div className="result-card error-card">
        <h2>No Prediction Data</h2>
        <p>Something went wrong. Please try again.</p>
        <button onClick={() => navigate('/predict')} className="back-button">
          Back to Form
        </button>
      </div>
    );
  }

  // Extract fields from the prediction result (adjust keys based on your FastAPI response)
  const {
    t5_recommendation = 'N/A',
    model_risk_score = 'N/A',
    predicted_return_percent = null,
    confidence = null,
    // Add any other fields your backend returns
  } = result;

  // Helper to format risk score as percentage
  const formatRisk = (score) => {
    if (score === 'N/A') return score;
    const num = parseFloat(score);
    return isNaN(num) ? score : `${(num * 100).toFixed(1)}%`;
  };

  // Determine recommendation class for styling
  const getRecommendationClass = () => {
    const rec = t5_recommendation?.toLowerCase();
    if (rec === 'buy' || rec === 'strong buy') return 'rec-buy';
    if (rec === 'sell' || rec === 'strong sell') return 'rec-sell';
    return 'rec-hold';
  };

  return (
    <div className="result-card">
      <h2 className="result-title">AI Prediction Result</h2>

      <div className={`recommendation ${getRecommendationClass()}`}>
        <span className="label">Recommendation</span>
        <strong className="value">{t5_recommendation}</strong>
      </div>

      <div className="risk-score">
        <span className="label">Model Risk Score</span>
        <span className="value">{formatRisk(model_risk_score)}</span>
      </div>

      {predicted_return_percent && (
        <div className="return">
          <span className="label">Predicted Return</span>
          <span className="value">{predicted_return_percent}%</span>
        </div>
      )}

      {confidence && (
        <div className="confidence">
          <span className="label">Confidence</span>
          <span className="value">{confidence}%</span>
        </div>
      )}

      <button onClick={() => navigate('/predict')} className="back-button">
        Make Another Prediction
      </button>
    </div>
  );
}

export default PredictionResult;