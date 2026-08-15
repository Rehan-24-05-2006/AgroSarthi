import React, { useState } from "react";
import { get } from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./style/CropRecommendation.css";

function CropRecommendation() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasFetched, setHasFetched] = useState(false);

  const fetchRecommendations = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await get("/advise/crop-recommendation");
      setRecommendations(data.recommendations || []);
      setHasFetched(true);
    } catch (err) {
      console.error("Fetch error:", err);
      setError(err.message || "Failed to fetch recommendations.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="recommendation-page">
      <Navbar />

      <main className="recommendation-main">
        {/* ===== HERO SECTION ===== */}
        <section className="hero-section glass">
          <div className="hero-bg">
            <img
              src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop"
              alt="Crop field"
            />
            <div className="hero-overlay">
              <div className="hero-content">
                <h1>
                  <i className="fas fa-seedling"></i> Smart Crop Recommendations
                </h1>
                <p>
                  Get AI‑powered suggestions on which crops to plant based on
                  current weather, soil, and market conditions.
                </p>
                <button
                  className="btn-fetch"
                  onClick={fetchRecommendations}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i> Analyzing...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-magic"></i> Get Recommendations
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ===== ERROR DISPLAY ===== */}
        {error && (
          <div className="error-box glass">
            <i className="fas fa-exclamation-circle"></i>
            <p>{error}</p>
          </div>
        )}

        {/* ===== RECOMMENDATIONS RESULTS ===== */}
        {hasFetched && (
          <section className="results-section">
            <h2>
              <i className="fas fa-list-ul"></i> Recommended Crops for You
            </h2>

            {recommendations.length === 0 ? (
              <div className="no-results glass">
                <i className="fas fa-info-circle"></i>
                <p>No recommendations available at this time.</p>
              </div>
            ) : (
              <div className="recommendation-grid">
                {recommendations.map((crop, index) => (
                  <div className="crop-card glass" key={index}>
                    <div className="crop-header">
                      <h3>{crop.cropName}</h3>
                      <span className="score">
                        {crop.suitabilityScore}%
                      </span>
                    </div>
                    <div className="crop-details">
                      <div className="detail-item">
                        <i className="fas fa-water"></i>
                        <span className="label">Water</span>
                        <span className="value">{crop.waterRequirement}</span>
                      </div>
                      <div className="detail-item">
                        <i className="fas fa-clock"></i>
                        <span className="label">Duration</span>
                        <span className="value">{crop.durationDays} days</span>
                      </div>
                    </div>
                    <div className="crop-reason">
                      <i className="fas fa-lightbulb"></i>
                      <p>{crop.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ===== TRUST & BENEFITS SECTION ===== */}
        <section className="trust-section">
          <div className="trust-image">
            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2076&auto=format&fit=crop"
              alt="Farming trust"
            />
          </div>
          <div className="trust-content glass">
            <h2>
              <i className="fas fa-hand-holding-heart"></i> Why Trust AgroSarthi?
            </h2>
            <p>
              Our recommendations are powered by advanced AI models that analyse
              real‑time weather data, soil health indicators, and market trends.
              We help you make informed decisions that maximise yield and profit.
            </p>
            <div className="benefits">
              <div className="benefit-item">
                <i className="fas fa-check-circle"></i>
                <span>95% accuracy in crop selection</span>
              </div>
              <div className="benefit-item">
                <i className="fas fa-check-circle"></i>
                <span>10,000+ farmers already benefited</span>
              </div>
              <div className="benefit-item">
                <i className="fas fa-check-circle"></i>
                <span>24/7 expert support available</span>
              </div>
            </div>
            <p className="trust-quote">
              <i className="fas fa-quote-left"></i>
              “AgroSarthi transformed our farming – we now choose the right crops
              every season.”
              <span>— Rajesh Kumar, Farmer</span>
            </p>
          </div>
        </section>

        {/* ===== FOOTER NOTE ===== */}
        <div className="footer-note glass">
          <div className="note-icon">
            <i className="fas fa-robot"></i>
          </div>
          <div className="note-text">
            <p>
              Recommendations are generated using machine learning. Always
              consider local expert advice before making final decisions.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default CropRecommendation;