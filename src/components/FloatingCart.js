// src/components/FloatingCart.js
import React, { useState, useMemo } from 'react';
import '../CSS/FloatingCart.css';

const ITEMS_PER_PAGE = 5;

const FloatingCart = ({ cartItems, adjustQuantity, proceedToCheckout, isOverlay, closeSidebar }) => {
  const [currentPage, setCurrentPage] = useState(1);

  // Calculates total cost based on price * quantity
  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cartItems]);

  const totalPages = Math.ceil(cartItems.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  
  const currentItems = cartItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  
  const totalItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const goToNextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const goToPrevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  
  useMemo(() => {
      if (currentPage > totalPages && totalPages > 0) {
          setCurrentPage(totalPages);
      } else if (totalPages === 0) {
          setCurrentPage(1);
      }
  }, [cartItems.length, currentPage, totalPages]);

  const rootClassName = isOverlay ? 'cart-overlay-mini' : 'cart-page-container';

  return (
    <div className={rootClassName}>
      <div className="cart-content-wrapper">
        
        <div className="cart-list-section">
            
            <div className="cart-list-header">
                <h2 className="cart-header">{isOverlay ? `My Basket (${totalItemsCount})` : 'Your Sweet Basket 🧺'}</h2>
                {isOverlay && (
                    <button className="close-btn" onClick={closeSidebar}>
                        ✕
                    </button>
                )}
            </div>

            {cartItems.length === 0 ? (
                <p className="empty-message-mini">Basket is empty!</p>
            ) : (
                <>
                <div className="cart-item-list">
                    {currentItems.map((item) => (
                        <div key={item.id} className="cart-item-card">
                            <span className="item-emoji">{item.image || '🍰'}</span>
                            <div className="item-details">
                                <h3 className="item-name-cart">{item.name}</h3>
                                <p className="item-price-cart">₱{(item.price * item.quantity).toFixed(2)}</p> 
                            </div>
                            
                            {/* Quantity Controls */}
                            <div className="quantity-controls">
                                <button 
                                    className="qty-btn" 
                                    onClick={() => adjustQuantity(item.id, -1)} 
                                >
                                    –
                                </button>
                                <span className="item-quantity-display">{item.quantity}</span>
                                <button 
                                    className="qty-btn" 
                                    onClick={() => adjustQuantity(item.id, 1)} 
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <div className="cart-pagination-controls">
                        <button onClick={goToPrevPage} disabled={currentPage === 1} className="cart-pagination-btn">
                            ←
                        </button>
                        <span className="cart-pagination-info">
                            Page {currentPage}/{totalPages}
                        </span>
                        <button onClick={goToNextPage} disabled={currentPage === totalPages} className="cart-pagination-btn">
                            →
                        </button>
                    </div>
                )}
                </>
            )}
        </div>

        {/* --- Summary/Checkout for Mini-View (Overlay) --- */}
        {isOverlay && cartItems.length > 0 && (
            <div className="mini-cart-summary">
                <div className="mini-summary-total">
                    <span>Subtotal:</span>
                    <span className="total-amount">₱{total.toFixed(2)}</span>
                </div>
                <button 
                    className="checkout-btn" 
                    onClick={proceedToCheckout}
                >
                    Proceed to Cart →
                </button>
            </div>
        )}
        
        {/* --- FULL CART SUMMARY (Not in overlay mode) --- */}
        {!isOverlay && (
            <div className="cart-summary">
                <h2 className="summary-title">Order Summary</h2>
                
                {/* Dynamic Product Breakdown (The Receipt) */}
                <div className="summary-breakdown">
                    {cartItems.map(item => (
                        <div key={item.id} className="summary-item-line">
                            <span className="summary-item-name">{item.name} (x{item.quantity})</span>
                            <span className="summary-item-price">₱{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                </div>

                <div className="summary-total final-total">
                    <span>**Total Cost:**</span>
                    <span className="total-amount">₱{total.toFixed(2)}</span>
                </div>
                
                <button className="checkout-btn" onClick={proceedToCheckout}>Finalize Order</button>
            </div>
        )}
      </div>
    </div>
  );
};

export default FloatingCart;