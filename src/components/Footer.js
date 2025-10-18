// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import '../CSS/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-logo">
          Sweet Delight 🌸
        </div>

        <div className="footer-links">
          {/* Quick links to existing pages */}
          <Link to="/branches">Our Locations</Link>
          <Link to="/contacts">Contact Us</Link>
          {/* Placeholder for future links */}
          <Link to="/policy">Privacy Policy</Link>
        </div>
      </div>
      
      <div className="footer-copyright">
        © {currentYear} Sweet Delight. All rights reserved. Made with love.
      </div>
    </footer>
  );
};

export default Footer;