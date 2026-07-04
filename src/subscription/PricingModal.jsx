// components/PricingModal.jsx
import { useState, useEffect } from 'react';
import { purchaseSubscription, verifyPayment } from '../services/api';
import toast from 'react-hot-toast';
import './style/PricingModal.css'


const UPI_ID = 'txwort@oksbi'; // ← YOUR REAL UPI ID

export default function PricingModal({ onClose, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [txnId, setTxnId] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('starter');
  const [qrCode, setQrCode] = useState(null);
  const [step, setStep] = useState(1); // 1=Select Plan, 2=Scan QR & Pay, 3=Verify

  const plans = {
    starter: { name: 'Starter', price: 299, predictions: 100 },
    premium: { name: 'Premium', price: 2999, predictions: 3000 },
  };

  // Generate QR code when plan is selected
  useEffect(() => {
    generateQR();
  }, [selectedPlan]);

  const generateQR = () => {
    const plan = plans[selectedPlan];
    const upiUri = `upi://pay?pa=${UPI_ID}&pn=AlphaQuant&am=${plan.price}&tn=AlphaQuant-${plan.name}&cu=INR`;
    
    // Use Google Charts API for QR (no library needed!)
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&color=667eea&data=${encodeURIComponent(upiUri)}`;
    setQrCode(qrUrl);
  };

  const handleProceedToPay = () => {
    setStep(2);
  };

  const handleVerify = async () => {
    if (!txnId.trim() || txnId.length < 6) {
      toast.error('Please enter a valid Transaction ID');
      return;
    }
    
    setLoading(true);
    try {
      // First create payment
      const paymentRes = await purchaseSubscription({
        plan_type: selectedPlan,
        amount: plans[selectedPlan].price,
        payment_method: 'upi',
      });

      // Then verify with transaction ID
      await verifyPayment({
        transaction_id: txnId,
        payment_id: paymentRes.data.payment?.id || paymentRes.data.id,
      });

      toast.success('🎉 Subscription activated!');
      onSuccess();
      onClose();
    } catch (err) {
      const msg = err.response?.data?.error || 'Verification failed. Please try again.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>🔐 Activate Your Subscription</h2>

        {/* Step Indicator */}
        <div className="steps">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Plan</div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Pay</div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>3. Verify</div>
        </div>

        {/* Step 1: Select Plan */}
        {step === 1 && (
          <>
            <div className="plans">
              {Object.entries(plans).map(([key, plan]) => (
                <label
                  key={key}
                  className={`plan-card ${selectedPlan === key ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    value={key}
                    checked={selectedPlan === key}
                    onChange={() => setSelectedPlan(key)}
                  />
                  <div className="plan-info">
                    <strong>{plan.name}</strong>
                    <span className="plan-price">₹{plan.price}/month</span>
                    <span className="plan-features">
                      ✅ {plan.predictions} predictions/month
                      {key === 'premium' && (
                        <>
                          <br />✅ Advanced Analysis
                          <br />✅ Priority Support
                        </>
                      )}
                      {key === 'starter' && (
                        <>
                          <br />✅ Intermediate Analysis
                          <br />✅ Prediction History
                        </>
                      )}
                    </span>
                  </div>
                  {selectedPlan === key && <span className="checkmark">✓</span>}
                </label>
              ))}
            </div>
            <button onClick={handleProceedToPay} className="primary-btn">
              Continue to Payment →
            </button>
          </>
        )}

        {/* Step 2: QR Code & Payment */}
        {step === 2 && (
          <div className="payment-section">
            <div className="qr-wrapper">
              <h3>Scan & Pay with any UPI App</h3>
              {qrCode && (
                <img
                  src={qrCode}
                  alt="UPI QR Code"
                  className="qr-image"
                />
              )}
              <div className="upi-details">
                <p className="amount">₹{plans[selectedPlan].price}</p>
                <p className="upi-id-label">UPI ID:</p>
                <code className="upi-id">{UPI_ID}</code>
              </div>
              <div className="payment-instructions">
                <p>📱 <strong>How to pay:</strong></p>
                <ol>
                  <li>Open Google Pay, PhonePe, or Paytm</li>
                  <li>Scan this QR code or enter the UPI ID above</li>
                  <li>Pay ₹{plans[selectedPlan].price}</li>
                  <li>Copy the <strong>Transaction ID</strong></li>
                  <li>Click "I've Paid" below</li>
                </ol>
              </div>
            </div>
            <button onClick={() => setStep(3)} className="primary-btn">
              ✅ I've Paid - Enter Transaction ID
            </button>
            <button onClick={() => setStep(1)} className="back-btn">
              ← Change Plan
            </button>
          </div>
        )}

        {/* Step 3: Verify Transaction */}
        {step === 3 && (
          <div className="verify-section">
            <h3>Verify Your Payment</h3>
            <p>Enter the Transaction ID from your UPI app</p>
            
            <div className="txn-input">
              <label>UPI Transaction ID:</label>
              <input
                type="text"
                value={txnId}
                onChange={(e) => setTxnId(e.target.value)}
                placeholder="e.g., TXN1234567890"
                className="txn-field"
                autoFocus
              />
              <p className="txn-hint">
                You can find this in your UPI app's transaction history
              </p>
            </div>

            <button
              onClick={handleVerify}
              disabled={loading || txnId.length < 6}
              className="primary-btn"
            >
              {loading ? '🔄 Verifying...' : '🔒 Activate Subscription'}
            </button>
            <button onClick={() => setStep(2)} className="back-btn">
              ← Back to QR Code
            </button>
          </div>
        )}

        <button onClick={onClose} className="cancel-btn">Cancel</button>
        <p className="note">
          *Manual verification – auto-payment integration coming soon.
        </p>
      </div>

  
    </div>
  );
}