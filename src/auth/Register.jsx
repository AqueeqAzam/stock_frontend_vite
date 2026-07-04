// Register.jsx
import React, { useState } from 'react';
import { register } from '../services/api';

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    name: '',
    password: '',
    confirm_password: '',  // ✅ Must match backend field name exactly!
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      // ✅ Send exactly what backend expects
      const payload = {
        username: formData.username.trim(),
        email: formData.email.trim().toLowerCase(),
        name: formData.name.trim(),
        password: formData.password,
        confirm_password: formData.confirm_password,  // ✅ Must match!
      };

      console.log('Sending registration data:', payload);
      
      const response = await register(payload);
      console.log('Registration response:', response);
      
      setSuccess('Registration successful! Please check your email to verify your account.');
      
      // Clear form
      setFormData({
        username: '',
        email: '',
        name: '',
        password: '',
        confirm_password: '',
      });

    } catch (err) {
      console.error('Registration error:', err);
      
      // ✅ Show specific validation errors from backend
      if (err.response?.data?.details) {
        const details = err.response.data.details;
        const errorMessages = Object.entries(details)
          .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`)
          .join('\n');
        setError(errorMessages);
      } else {
        setError(err.response?.data?.error || 'Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h2>Create Account</h2>
      
      {error && (
        <div className="error-message">
          <span className="error-icon">❌</span>
          <pre className="error-details">{error}</pre>
        </div>
      )}
      
      {success && (
        <div className="success-message">
          <span className="success-icon">✅</span>
          <p>{success}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            minLength={3}
            maxLength={30}
            placeholder="Choose a username"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="your@email.com"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            maxLength={100}
            placeholder="Your full name"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={8}
            placeholder="Min 8 characters"
            disabled={loading}
          />
        </div>

        <div className="form-group">
  <label htmlFor="confirm_password">Confirm Password</label>
  <input
    id="confirm_password"
    type="password"
    name="confirm_password"
    value={formData.confirm_password}
    onChange={handleChange}
    required
    minLength={8}
    placeholder="Re-enter password"
    disabled={loading}
  />
</div>

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>
    </div>
  );
}

export default Register;