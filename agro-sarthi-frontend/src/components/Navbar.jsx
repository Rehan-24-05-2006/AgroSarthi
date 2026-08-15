import React, { useState } from "react";
import "./Navbar.css";
import "../services/api";

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <i className="fas fa-leaf"></i>
          <span>Agro<span>Sarthi</span></span>
        </div>

        {/* Mobile Toggle */}
        <button className="navbar-toggle" onClick={toggleMobileMenu}>
          <i className={`fas ${mobileMenuOpen ? "fa-times" : "fa-bars"}`}></i>
        </button>

        {/* Nav Links */}
        <ul className={`navbar-links ${mobileMenuOpen ? "active" : ""}`}>
          <li>
            <a href="/dashboard" className="active">
              <i className="fas fa-home"></i> Home
            </a>
          </li>
          <li>
            <a href="/crop-recommendation">
              <i className="fas fa-seedling"></i> Crop Recommendations
            </a>
          </li>
          <li>
            <a href="/weather">
              <i className="fas fa-cloud-sun"></i> Weather
            </a>
          </li>
          <li>
            <a href="/disease-detection">
              <i className="fas fa-image"></i> Disease Detection
            </a>
          </li>
          <li>
            <a href="/crop-roadmap">
              <i className="fas fa-map-signs"></i> Crop Roadmap
            </a>
          </li>
          <li>
            <a href="/profile">
              <i className="fas fa-user-circle"></i> Profile
            </a>
          </li>
          <li>
            <a href="/login">
              <i className="fas fa-user-circle"></i> <button className="logout-button" onClick={() => {}}>
                Logout
              </button>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;