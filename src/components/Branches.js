// src/components/Branches.jsx
import React from 'react';
import '../CSS/Branches.css';

// Dummy Data for Branch Locations
const branchData = [
  { 
    id: 1, 
    name: "Cotton Candy Cloud Branch", 
    address: "123 Sugarplum Lane, Downtown", 
    hours: "Mon-Sat: 10:00 AM - 9:00 PM",
    themeColor: "#FFC0CB" // Light Pink
  },
  { 
    id: 2, 
    name: "Mint Meadow Park Branch", 
    address: "456 Green Tea Blvd, Suburbia", 
    hours: "Tue-Sun: 11:00 AM - 7:00 PM",
    themeColor: "#A7E9AF" // Soft Mint Green
  },
  { 
    id: 3, 
    name: "Lavender Dream District", 
    address: "789 Violet Square, Arts Quarter", 
    hours: "Wed-Fri: 1:00 PM - 10:00 PM",
    themeColor: "#E4D3EC" // Lavender
  },
];

const Branches = () => {
  return (
    <div className="branches-container">
      <h1 className="branches-header">Find Your Sweet Delight Location</h1>
      <p className="branches-tagline">Visit one of our cozy spots for a magical treat!</p>

      <div className="branch-grid">
        {branchData.map((branch) => (
          <div key={branch.id} className="branch-card" style={{ borderColor: branch.themeColor }}>
            
            <div className="branch-icon" style={{ color: branch.themeColor }}>
                ★
            </div>
            
            <h2 className="branch-name">{branch.name}</h2>
            
            <div className="branch-details">
                <p>📍 {branch.address}</p>
                <p>⏰ {branch.hours}</p>
            </div>

            <a 
                href={`https://maps.google.com/?q=${branch.address}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="map-link"
                style={{ backgroundColor: branch.themeColor }}
            >
                View Map
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Branches;