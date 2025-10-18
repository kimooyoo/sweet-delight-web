// src/components/Contacts.jsx
import React, { useState } from 'react';
import '../CSS/Contacts.css';

const Contacts = () => {
  // 1. State to manage form inputs
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  // 2. Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 3. Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert(`Thank you for reaching out, ${formData.name}! We'll be in touch soon.`);
    // In a real app, you would send this data to a backend API here.
    setFormData({ name: '', email: '', subject: '', message: '' }); // Clear form
  };

  return (
    <div className="contacts-container">
      <h1 className="contacts-header">Get In Touch With Sweet Delight</h1>
      <p className="contacts-tagline">We'd love to hear your questions, catering requests, or sweet feedback!</p>

      <div className="contact-content">
        
        {/* === Left Column: Contact Details (Kawaii Sidebar) === */}
        <div className="contact-info">
            <h2 className="info-title">Direct Contact 💖</h2>
            <div className="info-item">
                <p className="info-label">Email Us:</p>
                <p className="info-value">sweet@delight.com</p>
            </div>
            <div className="info-item">
                <p className="info-label">Call Us:</p>
                <p className="info-value">(555) 123-SWEET</p>
            </div>
            <div className="info-item">
                <p className="info-label">Location:</p>
                <p className="info-value">Main Branch, Downtown</p>
            </div>
            <div className="social-links">
                {/* Social media links placeholder */}
                <a href="#" className="social-icon">IG</a>
                <a href="#" className="social-icon">FB</a>
                <a href="#" className="social-icon">X</a>
            </div>
        </div>
        
        {/* === Right Column: The Contact Form === */}
        <form className="contact-form" onSubmit={handleSubmit}>
          
          <input 
            type="text" 
            name="name" 
            placeholder="Your Name" 
            value={formData.name} 
            onChange={handleChange} 
            required 
            className="form-input"
          />
          
          <input 
            type="email" 
            name="email" 
            placeholder="Your Email" 
            value={formData.email} 
            onChange={handleChange} 
            required 
            className="form-input"
          />
          
          <input 
            type="text" 
            name="subject" 
            placeholder="Subject" 
            value={formData.subject} 
            onChange={handleChange} 
            required 
            className="form-input"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
            className="form-textarea"
          ></textarea>

          <button type="submit" className="form-submit-btn">
            Send Sweet Message!
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contacts;