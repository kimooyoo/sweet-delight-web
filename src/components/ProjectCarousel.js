// src/components/ProjectCarousel.jsx
import React, { useState } from 'react';
import '../CSS/ProjectCarousel.css';

// Dummy Data for your products/projects
const products = [
  { id: 1, name: "Berry Bliss Cake", description: "Soft layers with fresh strawberries and cream.", image: "🍓", color: "#FFC0CB" },
  { id: 2, name: "Mint Chip Macarons", description: "Crunchy shells with a refreshing mint filling.", image: "🟢", color: "#A7E9AF" },
  { id: 3, name: "Galaxy Doughnut", description: "Swirled glaze with edible glitter and stars.", image: "✨", color: "#E4D3EC" },
];

const ProjectCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Logic to move to the next slide
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
  };

  // Logic to move to the previous slide
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + products.length) % products.length);
  };

  const currentProduct = products[currentIndex];

  return (
    <div className="carousel-page-container">
      <h2 className="carousel-page-title">Featured Sweet Delights</h2>

      <div className="carousel-wrapper" style={{ backgroundColor: currentProduct.color }}>
        
        {/* Previous Button */}
        <button className="carousel-button prev" onClick={prevSlide}>
          &lt;
        </button>

        {/* Current Product Card */}
        <div className="product-card">
          <div className="product-image-placeholder">
            {currentProduct.image}
          </div>
          <h3 className="product-name">{currentProduct.name}</h3>
          <p className="product-description">{currentProduct.description}</p>
          <button className="add-to-cart-btn">
            Add to Cart 🛍️
          </button>
        </div>
        
        {/* Next Button */}
        <button className="carousel-button next" onClick={nextSlide}>
          &gt;
        </button>
      </div>

      <div className="dot-navigation">
        {products.map((_, index) => (
          <span 
            key={index} 
            className={`dot ${index === currentIndex ? 'active-dot' : ''}`}
            onClick={() => setCurrentIndex(index)}
          >
            ●
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCarousel;