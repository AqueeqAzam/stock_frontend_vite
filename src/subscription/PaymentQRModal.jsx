// PaymentQRModal.jsx
import { useState, useEffect, useRef } from 'react';
import { AppAPI, getUpiId, verifyPayment } from '../services/api'; // your production API client

function PaymentQRModal({ formData, onClose, onSuccess }) {
  const [transactionId, setTransactionId] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState(null);
  const [upiId, setUpiId] = useState('');
  const [loadingUpi, setLoadingUpi] = useState(true);
  const abortControllerRef = useRef(null);

  // Fetch UPI ID when modal opens
  useEffect(() => {
    const fetchUpiId = async () => {
      try {
        setLoadingUpi(true);
        const response = await getUpiId(); // uses AppAPI, respects base URL
        setUpiId(response.data.upi_id);
      } catch (err) {
        setError('Unable to load payment details. Please refresh or try again later.');
        console.error('UPI ID fetch error:', err);
      } finally {
        setLoadingUpi(false);
      }
    };

    fetchUpiId();

    // Cleanup: abort any pending payment verification if modal unmounts
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const handleVerifyPayment = async () => {
    // Basic validation
    const trimmedId = transactionId.trim();
    if (!trimmedId) {
      setError('Please enter your UPI Transaction ID');
      return;
    }
    if (trimmedId.length < 6) {
      setError('Transaction ID seems too short. Please check and re-enter.');
      return;
    }

    setVerifying(true);
    setError(null);

    // Cancel previous verification if any
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const sessionId = localStorage.getItem('anonymous_session_id');

    try {
      // Step 1: Verify payment using your production API function
      const verifyResponse = await verifyPayment(
        {
          anonymous_session_id: sessionId,
          upi_transaction_id: trimmedId,
        },
        { signal: controller.signal }
      );

      if (verifyResponse.status !== 200) {
        throw new Error(verifyResponse.data?.error || 'Verification failed');
      }

      // Step 2: Payment verified – now call prediction again
      const payload = {
        ticker: formData.ticker.toUpperCase().trim(),
        trade_type: formData.trade_type.toLowerCase(),
        quantity: parseFloat(formData.quantity),
        entry_price: parseFloat(formData.entry_price),
        exit_price: parseFloat(formData.exit_price),
        holding_time: parseFloat(formData.holding_time),
        anonymous_session_id: sessionId,
      };

      // Use AppAPI (handles retries, timeout, etc.)
      const predictionResponse = await AppAPI.post('/predictions/', payload, {
        signal: controller.signal,
      });

      onSuccess(predictionResponse.data.prediction_result, predictionResponse.data.trade_input);
    } catch (err) {
      if (err.name === 'CanceledError') return; // request aborted
      let errorMsg = 'Payment verification failed. Please check your transaction ID and try again.';
      if (err.response?.data?.error) {
        errorMsg = err.response.data.error;
      } else if (err.response?.data && typeof err.response.data === 'string') {
        errorMsg = err.response.data;
      }
      setError(errorMsg);
    } finally {
      setVerifying(false);
      abortControllerRef.current = null;
    }
  };

  const qrCodeUrl = upiId
    ? `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi://pay?pa=${upiId}&pn=StockPredictor&am=6.00&cu=INR&tn=Prediction`
    : '';

  return (
    <div className="qr-modal">
      <div className="qr-modal-content">
        <h3>Pay ₹6 to unlock your prediction</h3>
        <p>Scan with Google Pay, PhonePe, or any UPI app</p>

        {loadingUpi && <p>Loading payment QR code...</p>}

        {!loadingUpi && upiId && (
          <>
            <img
              src={qrCodeUrl}
              alt="UPI QR Code"
              className="qr-image"
              onError={() => setError('Failed to load QR code. Please use UPI ID below.')}
            />
            <p>
              <strong>UPI ID:</strong> {upiId}
            </p>
          </>
        )}

        {!loadingUpi && !upiId && !error && (
          <p className="modal-error">Could not load payment information. Please try again later.</p>
        )}

        <input
          type="text"
          placeholder="Enter UPI Transaction ID after payment"
          value={transactionId}
          onChange={(e) => setTransactionId(e.target.value)}
          className="transaction-input"
          disabled={verifying}
        />

        {error && <p className="modal-error">{error}</p>}

        <div className="modal-buttons">
          <button onClick={handleVerifyPayment} disabled={verifying || loadingUpi || !upiId}>
            {verifying ? 'Verifying Payment…' : 'I Have Paid – Verify & Get Prediction'}
          </button>
          <button onClick={onClose} className="cancel-btn" disabled={verifying}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaymentQRModal;