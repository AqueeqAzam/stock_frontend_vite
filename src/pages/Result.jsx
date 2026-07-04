import { useLocation } from 'react-router-dom';
import './css/result.css';
import PredictionResult from './PredictionResult';

function Result() {
  const { state } = useLocation();
  const result = state?.result || null;

  return (
    <div className="result-container">
      <PredictionResult result={result} />
    </div>
  );
}

export default Result;