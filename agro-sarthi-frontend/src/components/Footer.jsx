import React from "react";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* ===== LEFT: Brand & Trust ===== */}
        <div className="footer-brand">
          <div className="footer-logo">
            <i className="fas fa-leaf"></i>
            <span>Agro<span>Sarthi</span></span>
          </div>
          <p className="footer-trust">
            <i className="fas fa-shield-alt"></i>
            Trusted by farmers across India. Your reliable partner in
            sustainable agriculture and crop management.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
            <a href="#" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
            <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
          </div>
        </div>

        {/* ===== MIDDLE: Quick Links ===== */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/dashboard"><i className="fas fa-chevron-right"></i> Home</a></li>
            <li><a href="/crop-recommendation"><i className="fas fa-chevron-right"></i> Crop Recommendations</a></li>
            <li><a href="/weather"><i className="fas fa-chevron-right"></i> Weather</a></li>
            <li><a href="/crop-roadmap"><i className="fas fa-chevron-right"></i> Crop Roadmap</a></li>
            <li><a href="/profile"><i className="fas fa-chevron-right"></i> Profile</a></li>
          </ul>
        </div>

        {/* ===== RIGHT: Contact ===== */}
        <div className="footer-contact">
          <h4>Get in Touch</h4>
          <div className="contact-item">
            <i className="fas fa-envelope"></i>
            <a href="mailto:help@agrosarthi.com">help@agrosarthi.com</a>
          </div>
          <div className="contact-item">
            <i className="fas fa-phone-alt"></i>
            <a href="tel:+919999999999">+91 99999 99999</a>
          </div>
          <div className="contact-item">
            <i className="fas fa-clock"></i>
            <span>Mon – Sat, 8:00 AM – 8:00 PM</span>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM BAR ===== */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>
            Made with <i className="fas fa-heart" style={{ color: "#dc2626" }}></i>by<strong>&nbsp;Rehan Khan</strong>
          </p>
          <p>
            &copy; {currentYear} AgroSarthi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;