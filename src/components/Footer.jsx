import './css/footer.css';

function Footer() {
  return (
    <footer className="footer">
  <div className="footer-container">
    
    <div className="footer-section">
      <h3>Alpha Quant</h3>
      <p>
        © 2025 Alpha Quant. All rights reserved.<br />
        Smart insights. Real signals. Better investing.
      </p>
      <p className="powered-by">Powered by Xnetous.</p>
    </div>

    <div className="footer-section">
      <h4>Legal</h4>
      <ul>
        <li><a href="/privacy-policy">Privacy Policy</a></li>
        <li><a href="/disclaimer">Disclaimer</a></li>
      </ul>
    </div>

    <div className="footer-section">
      <h4>Connect</h4>
      <ul>
        <li><a href="mailto:support@alphaquant.ai">support@alphaquant.ai</a></li>
        <li><a href="https://x.com/alphaquant" target="_blank" rel="noopener noreferrer">Follow us on X (Twitter)</a></li>
        <li><a href="https://xnetous.com" target="_blank" rel="noopener noreferrer">See our another product</a></li>
      </ul>
    </div>

  </div>

  <div className="footer-note">
    Alpha Quant is an AI-powered stock analysis platform and does not provide financial advice. Use responsibly. Investing involves risk.
  </div>
</footer>

  );
}

export default Footer;
