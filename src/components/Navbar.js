// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import '../CSS/Navbar.css';

const Navbar = () => {
  // The cute name/logo for your app
  const logo = "Sweet Delight 💖"; 

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        {/* Logo links back to Home */}
        <Link to="/">{logo}</Link>
      </div>
      
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/products">Products</Link>
        <Link to="/branches">Branches</Link>
        <Link to="/contacts">Contacts</Link>
        {/* The Cart link is styled to pop */}
        <Link to="/cart" className="cart-link">
          🛒 Cart
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;