// src/App.js

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom"; 

// Component Imports
import Navbar from "./components/Navbar";
import Welcome from "./components/Welcome";
import ProjectCarousel from "./components/ProjectCarousel";
import Menu from "./components/Menu";
import FloatingCart from "./components/FloatingCart";
import Branches from "./components/Branches";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import FloatingCartIcon from "./components/FloatingCartIcon";
import Checkout from "./components/Checkout";

// Main application logic wrapper
function MainApp() { 
  const navigate = useNavigate();
  const location = useLocation(); 
  
  const [cart, setCart] = useState([]);
  const [isCartAnimating, setIsCartAnimating] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // FIX: Logic to hide the cart icon on the Checkout AND the full Cart page
  const hideCartIcon = location.pathname === '/checkout' || location.pathname === '/cart';

  const toggleSidebar = () => setIsSidebarOpen(prev => !prev);
  
  const addToCart = (productToAdd) => {
    setCart(prevCart => {
      const existingItemIndex = prevCart.findIndex(item => item.id === productToAdd.id);
      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += 1;
        return newCart;
      } else {
        return [...prevCart, { ...productToAdd, quantity: 1 }];
      }
    });
    setIsCartAnimating(true); 
    setTimeout(() => { setIsCartAnimating(false); }, 500);
  };
  
  const adjustQuantity = (itemId, delta) => {
    setCart(prevCart => {
      const existingItemIndex = prevCart.findIndex(item => item.id === itemId);
      if (existingItemIndex === -1) return prevCart;

      const newCart = [...prevCart];
      const item = newCart[existingItemIndex];
      item.quantity += delta;
      
      if (item.quantity <= 0) {
        return newCart.filter(item => item.id !== itemId);
      }
      return newCart;
    });
  };
  
  const handleProceedToCart = () => {
    setIsSidebarOpen(false); 
    navigate("/cart"); 
  }
  
  const proceedToCheckoutHandler = () => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (totalItems === 0) {
        alert("Your Sweet Basket is empty! Please add some delights before checking out.");
        return;
    }
    navigate("/checkout"); 
  }

  return (
    <>
      <Navbar />
      
      {/* Renders icon ONLY if the current path is NOT /cart or /checkout */}
      {!hideCartIcon && (
        <FloatingCartIcon 
          itemCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
          isAnimating={isCartAnimating}
          onIconClick={toggleSidebar}
        />
      )}
      
      {/* Sidebar Overlay (Mini-View) */}
      {isSidebarOpen && (
        <FloatingCart 
          cartItems={cart} 
          adjustQuantity={adjustQuantity}
          proceedToCheckout={handleProceedToCart} 
          isOverlay={true}
          closeSidebar={toggleSidebar}
        />
      )}
      
      {/* --- Main Content Area Wrapper --- */}
      <div className="main-content-wrapper">
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/menu" element={<Menu addToCart={addToCart} />} />
            <Route path="/products" element={<ProjectCarousel />} />
            <Route path="/branches" element={<Branches />} />
            <Route path="/contacts" element={<Contacts />} />
            
            {/* Full Cart Page Route */}
            <Route path="/cart" element={
              <FloatingCart 
                cartItems={cart} 
                adjustQuantity={adjustQuantity}
                proceedToCheckout={proceedToCheckoutHandler}
                isOverlay={false}
              />
            } />
            
            {/* Final Checkout Route */}
            <Route path="/checkout" element={<Checkout cartItems={cart} />} /> 
          </Routes>
      </div>
      <Footer />
    </>
  );
}

// Wrapper component to contain the Router
export default function App() {
    return (
        <Router>
            <MainApp />
        </Router>
    );
}