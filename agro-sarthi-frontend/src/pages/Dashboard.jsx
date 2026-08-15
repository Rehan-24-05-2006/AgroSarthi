import React, { useEffect, useState } from "react";
import { get } from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./style/Dashboard.css";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await get("/farmer/farmer-dashboard");
        console.log("Dashboard Data:", data);
        setDashboardData(data);
      } catch (err) {
        console.error("Error:", err);
        setError(err.message || "Unable to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-page">
        <Navbar />
        <main className="dashboard-main">
          <div className="loader">
            <div className="spinner"></div>
            <p>Loading your dashboard...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-page">
        <Navbar />
        <main className="dashboard-main">
          <div className="error-box">
            <i className="fas fa-exclamation-triangle"></i>
            <h2>Oops! Something went wrong</h2>
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              <i className="fas fa-redo"></i> Retry
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <Navbar />

      <main className="dashboard-main">
        {/* ===== HERO – GLASS CARD ===== */}
        <section className="hero-glass">
          <div className="hero-content">
            <div className="hero-left">
              <span className="badge">
                <i className="fas fa-leaf"></i> AgroSarthi
              </span>
              <h1>
                Namaste, <span className="highlight">{dashboardData?.farmerName || "Farmer"}</span>
              </h1>
              <div className="info-grid">
                <div className="info-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <span className="label">City</span>
                    <span className="value">{dashboardData?.city || "Not set"}</span>
                  </div>
                </div>
                <div className="info-item">
                  <i className="fas fa-thermometer-half"></i>
                  <div>
                    <span className="label">Temperature</span>
                    <span className="value">{dashboardData?.temperature || "--"}°C</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-right">
              <div className="avatar-container">
                <div className="ring ring-1"></div>
                <div className="ring ring-2"></div>
                <div className="avatar">
                  <img
                    src="https://t4.ftcdn.net/jpg/12/50/32/05/360_F_1250320539_mSBEKgn75R0ITYmIU0euFdPaWRw8tsnO.jpg"
                    alt="Farmer"
                  />
                </div>
                <div className="floating-icon icon-1"><i className="fas fa-seedling"></i></div>
                <div className="floating-icon icon-2"><i className="fas fa-cloud-sun"></i></div>
                <div className="floating-icon icon-3"><i className="fas fa-tractor"></i></div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CROP TRUST & GROWTH SECTION ===== */}
        <section className="crop-section">
          <div className="crop-card glass">
            <div className="crop-image">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1932&auto=format&fit=crop"
                alt="Wheat crop"
              />
            </div>
            <div className="crop-content">
              <h2>
                <i className="fas fa-seedling"></i> Trust in Every Grain
              </h2>
              <p>
                At AgroSarthi, we believe in the power of nature and the hard work
                of farmers. Our crops are nurtured with care, ensuring the highest
                quality and sustainability.
              </p>
              <div className="growth-metrics">
                <div className="metric">
                  <span className="number">95%</span>
                  <span className="label">Crop Quality</span>
                </div>
                <div className="metric">
                  <span className="number">10K+</span>
                  <span className="label">Farmers Trust</span>
                </div>
                <div className="metric">
                  <span className="number">80%</span>
                  <span className="label">Growth Rate</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== PROGRAM / CONTENT BLOCK ===== */}
        <section className="program-section">
          <div className="program-card glass">
            <h2>
              <i className="fas fa-hand-holding-heart"></i> Our Commitment to Farmers
            </h2>
            <div className="program-grid">
              <div className="program-item">
                <i className="fas fa-tractor"></i>
                <h4>Modern Techniques</h4>
                <p>We bring the latest farming innovations directly to your field.</p>
              </div>
              <div className="program-item">
                <i className="fas fa-cloud-sun"></i>
                <h4>Weather Advisory</h4>
                <p>Real-time weather updates to protect your crops.</p>
              </div>
              <div className="program-item">
                <i className="fas fa-chart-line"></i>
                <h4>Market Insights</h4>
                <p>Know the best time to sell and maximize your profits.</p>
              </div>
              <div className="program-item">
                <i className="fas fa-users"></i>
                <h4>Farmer Community</h4>
                <p>Connect with fellow farmers and share knowledge.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== QUOTE ===== */}
        <section className="quote-glass">
          <div className="quote-card">
            <i className="fas fa-quote-left"></i>
            <blockquote>
              "Farming is not just a profession — it's a way of life."
            </blockquote>
            <cite>— AgroSarthi Team</cite>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Dashboard;