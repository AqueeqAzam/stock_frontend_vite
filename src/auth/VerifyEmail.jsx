// src/auth/VerifyEmail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { verifyEmail } from '../services/api';

function VerifyEmail() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('verifying');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('No verification token provided.');
      return;
    }

    const verifyUserEmail = async () => {
      try {
        await verifyEmail(token);
        setStatus('success');
        setMessage('Email verified successfully!');
        setTimeout(() => navigate('/login'), 3000);
      } catch (err) {
        setStatus('error');
        setMessage(err.response?.data?.error || 'Invalid or expired verification link.');
      }
    };

    verifyUserEmail();
  }, [token, navigate]);

  return (
    <div style={{
      maxWidth: '500px',
      margin: '100px auto',
      textAlign: 'center',
      padding: '40px',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
    }}>
      {status === 'verifying' && (
        <>
          <div className="spinner"></div>
          <h2>Verifying your email...</h2>
          <p>Please wait while we verify your account.</p>
        </>
      )}

      {status === 'success' && (
        <>
          <div style={{ fontSize: '60px' }}>✅</div>
          <h2 style={{ color: '#2e7d32' }}>Email Verified!</h2>
          <p>{message}</p>
          <p style={{ color: '#666' }}>Redirecting to login page...</p>
          <Link to="/login" style={{
            display: 'inline-block',
            padding: '12px 30px',
            background: '#667eea',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '5px',
            marginTop: '15px'
          }}>
            Go to Login Now
          </Link>
        </>
      )}

      {status === 'error' && (
        <>
          <div style={{ fontSize: '60px' }}>❌</div>
          <h2 style={{ color: '#c62828' }}>Verification Failed</h2>
          <p>{message}</p>
          <div style={{ marginTop: '20px' }}>
            <Link to="/register" style={{
              display: 'inline-block',
              padding: '12px 25px',
              background: '#667eea',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '5px',
              marginRight: '10px'
            }}>
              Register Again
            </Link>
            <Link to="/login" style={{
              display: 'inline-block',
              padding: '12px 25px',
              border: '2px solid #667eea',
              color: '#667eea',
              textDecoration: 'none',
              borderRadius: '5px'
            }}>
              Go to Login
            </Link>
          </div>
        </>
      )}

      <style>{`
        .spinner {
          width: 50px;
          height: 50px;
          border: 4px solid #e0e0e0;
          border-top-color: #667eea;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 20px;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

// ✅ THIS IS THE IMPORTANT LINE - Must have default export!
export default VerifyEmail;