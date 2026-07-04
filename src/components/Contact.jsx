import React from 'react';
import './css/contact.css';

const Contact = () => {
  return (
    <div className="contact-container">
      <h1>📬 Contact Us</h1>

      <p>
        Thank you for using <strong>AlphaQuant</strong> — an AI-powered platform for financial insights.
        This platform is proudly created and maintained by <strong>Xnetous</strong>.
      </p>

      <h2>📞 Helpline & Support</h2>
      <p>
        For any queries, feedback, or support, reach us at:
        <br />
        <span className="email">xnetous2023@gmail.com</span>
      </p>

      <h2>🤝 Partnership & Collaboration</h2>
      <p>
        If you're interested in collaborating with us or exploring partnership opportunities, drop us a message at our helpline.
      </p>

      <h2>🌐 Platform Credits</h2>
      <p>
        AlphaQuant is developed by <strong>Xnetous</strong>, committed to building intelligent tools that empower users
        with financial knowledge and AI innovation.
      </p>

      <p className="footer-note">
        We look forward to hearing from you — Xnetous Team
      </p>
    </div>
  );
};

export default Contact;
