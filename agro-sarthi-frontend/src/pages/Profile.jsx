import React, { useState, useEffect } from "react";
import { get, put } from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./style/Profile.css";

function Profile() {
  const [profile, setProfile] = useState({
    location: "",
    landArea: "",
    soilType: "",
    farmingType: "",
  });
  const [originalProfile, setOriginalProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch profile on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await get("/farmer/farmer-profile");
        setProfile(data);
        setOriginalProfile(data);
      } catch (err) {
        console.error("Profile fetch error:", err);
        setError("Failed to load profile. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    // Check if anything changed
    if (JSON.stringify(profile) === JSON.stringify(originalProfile)) {
      setSuccess("No changes to save.");
      setSaving(false);
      return;
    }

    try {
      await put("/farmer/farmer-detail", profile);
      setOriginalProfile(profile);
      setSuccess("Profile updated successfully!");
    } catch (err) {
      console.error("Update error:", err);
      setError(err.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  // Reset form to original
  const handleReset = () => {
    if (originalProfile) {
      setProfile(originalProfile);
      setError("");
      setSuccess("");
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="profile-page">
        <Navbar />
        <main className="profile-main">
          <div className="skeleton-profile">
            <div className="skeleton-avatar"></div>
            <div className="skeleton-field"></div>
            <div className="skeleton-field"></div>
            <div className="skeleton-field"></div>
            <div className="skeleton-field"></div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="profile-page">
      <Navbar />

      <main className="profile-main">
        {/* ===== HEADER ===== */}
        <div className="profile-header glass">
          <div className="profile-avatar">
            <i className="fas fa-user-tie"></i>
          </div>
          <div className="profile-title">
            <h1>Farmer Profile</h1>
            <p>Manage your farming details and preferences</p>
          </div>
        </div>

        {/* ===== PROFILE FORM ===== */}
        <form onSubmit={handleSubmit} className="profile-form glass">
          {/* Location */}
          <div className="form-group">
            <label htmlFor="location">
              <i className="fas fa-map-pin"></i> Location
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={profile.location}
              onChange={handleChange}
              placeholder="e.g. Indore, Madhya Pradesh"
            />
          </div>

          {/* Land Area */}
          <div className="form-group">
            <label htmlFor="landArea">
              <i className="fas fa-vector-square"></i> Land Area (acres)
            </label>
            <input
              type="text"
              id="landArea"
              name="landArea"
              value={profile.landArea}
              onChange={handleChange}
              placeholder="e.g. 5, 10.5"
            />
          </div>

          {/* Soil Type */}
          <div className="form-group">
            <label htmlFor="soilType">
              <i className="fas fa-seedling"></i> Soil Type
            </label>
            <input
              type="text"
              id="soilType"
              name="soilType"
              value={profile.soilType}
              onChange={handleChange}
              placeholder="e.g. Slicky, Clayey, Sandy"
            />
          </div>

          {/* Farming Type */}
          <div className="form-group">
            <label htmlFor="farmingType">
              <i className="fas fa-tractor"></i> Farming Type
            </label>
            <input
              type="text"
              id="farmingType"
              name="farmingType"
              value={profile.farmingType}
              onChange={handleChange}
              placeholder="e.g. Sigeny, Organic, Traditional"
            />
          </div>

          {/* Messages */}
          {error && (
            <div className="message error">
              <i className="fas fa-exclamation-circle"></i> {error}
            </div>
          )}
          {success && (
            <div className="message success">
              <i className="fas fa-check-circle"></i> {success}
            </div>
          )}

          {/* Buttons */}
          <div className="form-actions">
            <button type="submit" className="btn-save" disabled={saving}>
              {saving ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Saving...
                </>
              ) : (
                <>
                  <i className="fas fa-save"></i> Save Changes
                </>
              )}
            </button>
            <button type="button" className="btn-reset" onClick={handleReset}>
              <i className="fas fa-undo"></i> Reset
            </button>
          </div>
        </form>

        {/* ===== FOOTER NOTE ===== */}
        <div className="profile-footer-note glass">
          <div className="note-icon">
            <i className="fas fa-shield-alt"></i>
          </div>
          <div className="note-text">
            <p>
              Your profile information helps us provide personalised
              recommendations and insights. Keep it up‑to‑date for the best
              experience.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Profile;