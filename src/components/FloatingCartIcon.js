// src/components/FloatingCartIcon.js

import React from 'react';
import '../CSS/FloatingCartIcon.css'; 

const FloatingCartIcon = ({ itemCount, isAnimating, onIconClick }) => {
  return (
    <div 
      className={`floating-icon-container ${isAnimating ? 'pop-animation' : ''}`}
      onClick={onIconClick} // Toggles the cart sidebar
    >
      <span className="icon-emoji">🛒</span>
      <span className="item-count">{itemCount}</span>
    </div>
  );
};

export default FloatingCartIcon;