// src/components/Menu.js
import React, { useState, useMemo } from 'react';
import '../CSS/Menu.css';

const ALL_MENU_ITEMS = [
  // Cakes (4 items)
  { id: 101, name: "Strawberry Cloud Cake", price: 65.00, type: "Cake", description: "Fluffy sponge, light cream, and sweet berries.", image: "🍰", color: "#FFC0CB" },
  { id: 102, name: "Velvet Red Dream", price: 70.00, type: "Cake", description: "Classic red velvet with cream cheese frosting.", image: "❤️", color: "#FFC0CB" },
  { id: 103, name: "Rainbow Sprinkle Layer", price: 67.50, type: "Cake", description: "Vanilla cake packed with joyful sprinkles.", image: "🌈", color: "#FFC0CB" },
  { id: 104, name: "Chocolate Lava Delight", price: 55.00, type: "Cake", description: "Warm, gooey chocolate center, pure bliss.", image: "🍫", color: "#FFC0CB" },
  
  // Pastries (6 items)
  { id: 201, name: "Lemon Star Cookies", price: 30.00, type: "Pastry", description: "Buttery shortbread with a zesty lemon glaze.", image: "⭐", color: "#F2E8A8" },
  { id: 202, name: "Vanilla Croissant", price: 45.00, type: "Pastry", description: "Flaky and buttery, perfect morning treat.", image: "🥐", color: "#F2E8A8" },
  { id: 203, name: "Blueberry Muffin", price: 37.50, type: "Pastry", description: "Loaded with fresh, juicy blueberries.", image: "🫐", color: "#F2E8A8" },
  { id: 204, name: "Pistachio Macarons", price: 35.00, type: "Pastry", description: "Sweet almond meringue with nutty filling.", image: "🟢", color: "#F2E8A8" },
  { id: 205, name: "Cinnamon Roll Swirl", price: 40.00, type: "Pastry", description: "Warm, spiced dough with thick icing.", image: "🌀", color: "#F2E8A8" },
  { id: 206, name: "Coconut Doughnut", price: 32.50, type: "Pastry", description: "Soft doughnut topped with toasted coconut.", image: "🥥", color: "#F2E8A8" },
  
  // Drinks (6 items)
  { id: 301, name: "Mint Hot Chocolate", price: 52.50, type: "Drink", description: "Rich cocoa topped with mint whipped cream.", image: "💚", color: "#A7E9AF" },
  { id: 302, name: "Lavender Latte", price: 55.00, type: "Drink", description: "A calming blend of coffee and floral essence.", image: "💜", color: "#E4D3EC" },
  { id: 303, name: "Iced Caramel Coffee", price: 57.50, type: "Drink", description: "Sweet and cold coffee with buttery caramel.", image: "🧊", color: "#A7E9AF" },
  { id: 304, name: "Tropical Fruit Smoothie", price: 60.00, type: "Drink", description: "A refreshing blend of mango and pineapple.", image: "🍹", color: "#A7E9AF" },
  { id: 305, name: "Matcha Bliss Tea", price: 47.50, type: "Drink", description: "Earthy green tea, whisked to perfection.", image: "🍵", color: "#A7E9AF" },
  { id: 306, name: "Pink Strawberry Milk", price: 42.50, type: "Drink", description: "Sweet and nostalgic, a childhood favorite.", image: "🥛", color: "#E4D3EC" },
];

const Menu = ({ addToCart }) => {
  const [selectedType, setSelectedType] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  
  const filteredItems = useMemo(() => {
    let items = ALL_MENU_ITEMS;
    if (selectedType !== 'All') {
      items = items.filter(item => item.type === selectedType);
    }
    return items;
  }, [selectedType]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredItems.slice(startIndex, startIndex + itemsPerPage);

  const goToNextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const goToPrevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  
  const handleTypeChange = (type) => {
    setSelectedType(type);
    setCurrentPage(1);
  };

  return (
    <div className="menu-container">
      <h1 className="menu-header">Our Full Menu of Delights!</h1>
      <p className="menu-description">Every item is baked fresh with the sweetest intentions.</p>

      <div className="menu-controls">
        {['All', 'Cake', 'Pastry', 'Drink'].map(type => (
          <button
            key={type}
            className={`sort-button ${selectedType === type ? 'active-sort' : ''}`}
            onClick={() => handleTypeChange(type)}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {currentItems.map((item) => (
          <div key={item.id} className="menu-card" style={{ borderColor: item.color }}>
            <div className="menu-image-placeholder">{item.image}</div>
            <h2 className="item-name" style={{ color: item.color }}>{item.name}</h2>
            <p className="item-type">Type: {item.type}</p>
            <p className="item-description">{item.description}</p>
            <div className="item-price">₱{item.price.toFixed(2)}</div>
            
            <button 
              className="add-to-cart-menu-btn"
              onClick={() => addToCart(item)}
            >
              Add to Basket 🧺
            </button>
          </div>
        ))}
      </div>

      {filteredItems.length > itemsPerPage && (
        <div className="pagination-controls">
          <button 
            onClick={goToPrevPage} 
            disabled={currentPage === 1}
            className="pagination-btn"
          >
            ← Previous
          </button>

          <span className="pagination-info">
            Page {currentPage} of {totalPages}
          </span>
          
          <button 
            onClick={goToNextPage} 
            disabled={currentPage === totalPages}
            className="pagination-btn"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export default Menu;