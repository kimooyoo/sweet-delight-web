// src/components/Welcome.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import '../CSS/Welcome.css';

const Welcome = () => {
  return (
    <div className="welcome-container">
      <div className="hero-section">
        
        <h1 className="welcome-title">
          Welcome to Sweet Delight!
        </h1>
        <p className="welcome-tagline">
          The Happiest Corner of the Internet, Baked with Love.
        </p>

        {/* This placeholder is where you would eventually place a cute illustration or product photo! */}
        <div className="kawaii-art-placeholder">
          🍰✨
        </div>

        {/* Main Call-to-Action to view the Menu */}
        <Link to="/menu" className="cta-button">
          Explore Our Menu of Delights!
        </Link>
      </div>
    </div>
  );
};

export default Welcome;