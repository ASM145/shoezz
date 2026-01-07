import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-box">
        <div className="footer-logo">Shoezz</div>

        <ul className="footer-links">
          <li><a href="/privacy">Privacy Policy</a></li>
          <li><a href="/terms">Terms of Service</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>

        <div className="footer-copy">© 2026 Shoezz. All rights reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;
