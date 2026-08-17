import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  // Load user data from localStorage on mount
  useEffect(() => {
    const email = localStorage.getItem("email");
    const name = localStorage.getItem("name") || email?.split("@")[0] || "";
    if (email) setUserEmail(email);
    if (name) setUserName(name);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleNavigation = () => {
    setMobileMenuOpen(false);
  };

  // ============================================================
  // LOGOUT – COMPLETELY CLEARS EVERYTHING
  // ============================================================
  const handleLogout = () => {
    if (!window.confirm("Are you sure you want to log out?")) return;

    localStorage.clear();
    sessionStorage.clear();

    setMobileMenuOpen(false);
    navigate("/login", { replace: true });
  };

  // ============================================================
  // GET USER INITIALS FOR AVATAR – Fallback to a default icon
  // ============================================================
  const getUserInitials = () => {
    if (userName) {
      const parts = userName.split(" ");
      if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
      return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
    }
    if (userEmail) {
      const parts = userEmail.split("@")[0];
      if (parts.length === 1) return parts.charAt(0).toUpperCase();
      return (parts.charAt(0) + parts.charAt(parts.length - 1)).toUpperCase();
    }
    // No fallback "U" – we'll show a default icon instead
    return null;
  };

  const navLinks = [
    { path: "/dashboard", label: "Home", icon: "fa-home" },
    { path: "/crop-recommendation", label: "Recommendations", icon: "fa-seedling" },
    { path: "/weather", label: "Weather", icon: "fa-cloud-sun" },
    { path: "/disease-detection", label: "Disease Detection", icon: "fa-microscope" },
    { path: "/crop-roadmap", label: "Crop Roadmap", icon: "fa-map-signs" },
    { path: "/profile", label: "Profile", icon: "fa-user-circle" },
  ];

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + "/");
  };

  const initials = getUserInitials();

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* ===== LOGO ===== */}
        <div className="navbar-logo" onClick={() => navigate("/dashboard")}>
          <div className="logo-icon">
            <i className="fas fa-leaf"></i>
          </div>
          <span className="logo-text">
            Agro<span>Sarthi</span>
          </span>
        </div>

        <button
          className="navbar-toggle"
          onClick={toggleMobileMenu}
          type="button"
          aria-label="Toggle menu"
        >
          <i className={`fas ${mobileMenuOpen ? "fa-times" : "fa-bars"}`}></i>
        </button>

        {/* ===== NAV LINKS ===== */}
        <ul className={`navbar-links ${mobileMenuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.path}>
              <a
                href={link.path}
                className={isActive(link.path) ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation();
                  navigate(link.path);
                }}
              >
                <i className={`fas ${link.icon}`}></i>
                <span>{link.label}</span>
              </a>
            </li>
          ))}

          <li className="nav-divider"></li>
          <li className="nav-user">
            <button
              type="button"
              className="logout-btn"
              onClick={handleLogout}
            >
              <i className="fas fa-sign-out-alt"></i>
              <span>Logout</span>
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;