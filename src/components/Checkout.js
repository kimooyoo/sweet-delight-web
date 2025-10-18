// src/components/Checkout.js
import React, { useState, useCallback } from 'react';
import '../CSS/Checkout.css';
import { useNavigate } from 'react-router-dom';

// --- Validation Functions ---
const validateStep1 = (data) => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneZipRegex = /^\d+$/; 

    // Contact Information Validation
    if (!data.email) errors.email = "Email is required.";
    else if (!emailRegex.test(data.email)) errors.email = "Invalid email format.";

    if (!data.phone) errors.phone = "Phone is required.";
    else if (!phoneZipRegex.test(data.phone)) errors.phone = "Numbers only.";

    // Shipping Address Validation
    if (!data.firstName) errors.firstName = "First Name is required.";
    if (!data.lastName) errors.lastName = "Last Name is required.";
    if (!data.address) errors.address = "Address is required.";
    if (!data.city) errors.city = "City is required.";
    if (!data.state) errors.state = "State is required.";
    
    if (!data.zipCode) errors.zipCode = "ZIP Code is required.";
    else if (!phoneZipRegex.test(data.zipCode)) errors.zipCode = "Numbers only.";

    return errors;
};

// --- Step 1 Component: Shipping ---
const Shipping = ({ nextStep, formData, updateFormData, errors }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validateStep1(formData);
        
        if (Object.keys(validationErrors).length > 0) {
            updateFormData({ errors: validationErrors });
            alert("Please fill in all required fields correctly.");
        } else {
            updateFormData({ errors: {} });
            nextStep();
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        updateFormData({ [name]: value });
    };
    
    const ErrorMsg = ({ field }) => (
        errors[field] ? <p className="error-message">{errors[field]}</p> : null
    );

    return (
        <form onSubmit={handleSubmit} className="checkout-step-content">
            <h2 className="step-title">Shipping Information</h2>
            <p className="section-header">Contact Information</p>
            
            <div className="form-row">
                <div className="input-group">
                    <input type="email" name="email" placeholder="Email *" value={formData.email || ''} onChange={handleChange} className="form-input-half" />
                    <ErrorMsg field="email" />
                </div>
                <div className="input-group">
                    <input type="tel" name="phone" placeholder="Phone *" value={formData.phone || ''} onChange={handleChange} className="form-input-half" />
                    <ErrorMsg field="phone" />
                </div>
            </div>

            <p className="section-header">Shipping Address</p>
            <div className="form-row">
                <div className="input-group">
                    <input type="text" name="firstName" placeholder="First Name *" value={formData.firstName || ''} onChange={handleChange} className="form-input-half" />
                    <ErrorMsg field="firstName" />
                </div>
                <div className="input-group">
                    <input type="text" name="lastName" placeholder="Last Name *" value={formData.lastName || ''} onChange={handleChange} className="form-input-half" />
                    <ErrorMsg field="lastName" />
                </div>
            </div>
            
            <input type="text" name="address" placeholder="Address *" value={formData.address || ''} onChange={handleChange} className="form-input-full" />
            <ErrorMsg field="address" />
            
            <input type="text" name="apartment" placeholder="Apartment, suite, etc. (optional)" value={formData.apartment || ''} onChange={handleChange} className="form-input-full" />

            <div className="form-row">
                <div className="input-group">
                    <input type="text" name="city" placeholder="City *" value={formData.city || ''} onChange={handleChange} className="form-input-third" />
                    <ErrorMsg field="city" />
                </div>
                <div className="input-group">
                    <input type="text" name="state" placeholder="State *" value={formData.state || ''} onChange={handleChange} className="form-input-third" />
                    <ErrorMsg field="state" />
                </div>
                <div className="input-group">
                    <input type="text" name="zipCode" placeholder="ZIP Code *" value={formData.zipCode || ''} onChange={handleChange} className="form-input-third" />
                    <ErrorMsg field="zipCode" />
                </div>
            </div>
            
            <button type="submit" className="checkout-next-btn">
                Continue to Payment →
            </button>
        </form>
    );
};

// --- Step 2 Component: Payment ---
const Payment = ({ nextStep, prevStep, updateFormData, formData }) => {
    const handleSubmit = () => {
        if (!formData.paymentMethod) {
            alert("Please select a payment method.");
            return;
        }
        nextStep();
    };

    const handleChange = (e) => {
        updateFormData({ paymentMethod: e.target.value });
    };

    return (
        <div className="checkout-step-content">
            <h2 className="step-title">Payment Method</h2>
            <div className="payment-options">
                <label className="payment-option-card">
                    <input type="radio" name="paymentMethod" value="Card" checked={formData.paymentMethod === 'Card'} onChange={handleChange} />
                    Credit/Debit Card
                </label>
                <label className="payment-option-card">
                    <input type="radio" name="paymentMethod" value="PayPal" checked={formData.paymentMethod === 'PayPal'} onChange={handleChange} />
                    PayPal
                </label>
                <label className="payment-option-card">
                    <input type="radio" name="paymentMethod" value="COD" checked={formData.paymentMethod === 'COD'} onChange={handleChange} />
                    Cash on Delivery (COD)
                </label>
            </div>
            <div className="form-actions">
                <button onClick={prevStep} className="checkout-prev-btn">
                    ← Back
                </button>
                <button onClick={handleSubmit} className="checkout-next-btn">
                    Review Order →
                </button>
            </div>
        </div>
    );
};

// --- Step 3 Component: Review ---
const Review = ({ cartItems, prevStep, formData }) => {
    const navigate = useNavigate();
    
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxRate = 0.05;
    const shippingCost = cartItems.length > 0 ? 50.00 : 0; // Updated shipping cost to reflect pesos
    const tax = subtotal * taxRate;
    const finalTotal = subtotal + tax + shippingCost;
    
    const handlePlaceOrder = () => {
        alert("🎉 Your Sweet Delight Order has been Placed!");
        // Clear cart logic would go here
        navigate('/');
    };

    return (
        <div className="checkout-step-content review-step">
            <h2 className="step-title">Review & Place Order</h2>
            
            <div className="review-details-grid">
                {/* --- Review Section 1: Shipping --- */}
                <div className="review-section shipping-review">
                    <h3>Delivery Address</h3>
                    <p>Name: <span>{formData.firstName} {formData.lastName}</span></p>
                    <p>Address: <span>{formData.address}</span></p>
                    <p>City/State/Zip: <span>{formData.city}, {formData.state} {formData.zipCode}</span></p>
                    <p>Phone: <span>{formData.phone}</span></p>
                </div>

                {/* --- Review Section 2: Payment --- */}
                <div className="review-section payment-review">
                    <h3>Payment Method</h3>
                    <p>Method: <span>{formData.paymentMethod || 'Not Selected'}</span></p>
                </div>
            </div>

            <div className="review-summary-area">
                <h3 className="summary-heading">Final Cost Summary</h3>
                <div className="review-totals">
                    <p>Subtotal: <span>₱{subtotal.toFixed(2)}</span></p>
                    <p>Shipping: <span>₱{shippingCost.toFixed(2)}</span></p>
                    <p>Tax (5%): <span>₱{tax.toFixed(2)}</span></p>
                    <p className="final-review-total">Total: <span>₱{finalTotal.toFixed(2)}</span></p>
                </div>
            </div>

            <div className="form-actions">
                <button onClick={prevStep} className="checkout-prev-btn">
                    ← Back
                </button>
                <button onClick={handlePlaceOrder} className="checkout-place-order-btn">
                    Place Final Order
                </button>
            </div>
        </div>
    );
};


// --- Main Checkout Component ---
const Checkout = ({ cartItems }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [checkoutFormData, setCheckoutFormData] = useState({
        paymentMethod: 'Card', 
        errors: {}
    });
    const steps = ['Shipping', 'Payment', 'Review'];
    
    const updateFormData = useCallback((newFields) => {
        setCheckoutFormData(prev => ({ 
            ...prev, 
            ...newFields, 
            errors: newFields.errors || prev.errors 
        }));
    }, []);

    const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length));
    const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

    const renderStep = () => {
        const stepProps = {
            nextStep,
            prevStep,
            formData: checkoutFormData,
            updateFormData,
            cartItems,
            errors: checkoutFormData.errors
        };
        
        switch (currentStep) {
            case 1:
                return <Shipping {...stepProps} />;
            case 2:
                return <Payment {...stepProps} />;
            case 3:
                return <Review {...stepProps} />;
            default:
                return <Shipping {...stepProps} />;
        }
    };

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingCost = cartItems.length > 0 ? 50.00 : 0;
    const tax = subtotal * 0.05;
    const finalTotal = subtotal + tax + shippingCost;


    return (
        <div className="checkout-container">
            <div className="checkout-main-content">
                
                {/* --- Step Indicator (1, 2, 3) --- */}
                <div className="step-indicator">
                    {steps.map((step, index) => (
                        <div key={index} className={`step ${index + 1 === currentStep ? 'active' : ''} ${index + 1 < currentStep ? 'completed' : ''}`}>
                            <span className="step-number">{index + 1}</span>
                            <span className="step-name">{step}</span>
                        </div>
                    ))}
                </div>
                
                {/* --- Current Step Content --- */}
                <div className="step-form-area">
                    {renderStep()}
                </div>
            </div>

            {/* --- Order Summary (Right Column) --- */}
            <div className="checkout-summary-wrapper">
                <div className="checkout-summary">
                    <h3 className="summary-title-checkout">Order Summary</h3>
                    
                    {/* Totals Breakdown */}
                    <div className="checkout-totals">
                        <div className="total-line"><span>Subtotal:</span><span>₱{subtotal.toFixed(2)}</span></div>
                        <div className="total-line"><span>Shipping:</span><span className="shipping-cost">₱{shippingCost.toFixed(2)}</span></div>
                        <div className="total-line"><span>Tax (5%):</span><span>₱{tax.toFixed(2)}</span></div>
                        <div className="total-line final"><span>Total:</span><span className="final-price">₱{finalTotal.toFixed(2)}</span></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;