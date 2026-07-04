
import './css/predict.css';
import PredictionForm from './PredictionForm';

function Predict() {
  return (
    <div className="predict-container">
      <h1 className="predict-title">Enter Stock Details</h1>
      <PredictionForm />
    </div>
  );
}

export default Predict;