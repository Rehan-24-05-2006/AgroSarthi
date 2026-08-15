import React, { useState } from "react";
import { post } from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./style/DiseaseDetection.css";

function DiseaseDetection() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    // Handle image selection
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
            setError("");
            setResult(null);
        }
    };

    // Handle drag & drop
    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) {
            setSelectedImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
            setError("");
            setResult(null);
        }
    };

    const handleDragOver = (e) => e.preventDefault();

    // Handle description change
    const handleDescriptionChange = (e) => {
        setDescription(e.target.value);
    };

    // Submit analysis
    const handleAnalyze = async () => {
        if (!selectedImage) {
            setError("Please select an image to analyze.");
            return;
        }

        setLoading(true);
        setError("");
        setResult(null);

        try {
            const formData = new FormData();
            formData.append("image", selectedImage);
            formData.append("description", description);

            const response = await post(
                "/detection/analyze",
                formData
            );

            setResult(response);
        } catch (err) {
            console.error("Analysis error:", err);
            setError(err.message || "Failed to analyze the image. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Clear everything
    const handleReset = () => {
        setSelectedImage(null);
        setImagePreview(null);
        setDescription("");
        setResult(null);
        setError("");
    };

    return (
        <div className="detection-page">
            <Navbar />

            <main className="detection-main">
                {/* ===== HEADER ===== */}
                <div className="detection-header glass">
                    <div className="header-icon">
                        <i className="fas fa-microscope"></i>
                    </div>
                    <div className="header-text">
                        <h1>Crop Disease Detection</h1>
                        <p>Upload a crop image and get instant AI‑powered disease analysis</p>
                    </div>
                </div>

                {/* ===== UPLOAD & ANALYSIS SECTION ===== */}
                <div className="detection-grid">
                    {/* LEFT: Upload + Form */}
                    <div className="upload-card glass">
                        <h2>
                            <i className="fas fa-cloud-upload-alt"></i> Upload Image
                        </h2>

                        {/* Drag & Drop / File Input */}
                        <div
                            className={`drop-zone ${imagePreview ? "has-image" : ""}`}
                            onDrop={handleDrop}
                            onDragOver={handleDragOver}
                        >
                            {imagePreview ? (
                                <div className="preview-container">
                                    <img src={imagePreview} alt="Crop preview" />
                                    <button
                                        className="remove-image"
                                        onClick={() => {
                                            setSelectedImage(null);
                                            setImagePreview(null);
                                        }}
                                        title="Remove image"
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <i className="fas fa-image upload-icon"></i>
                                    <p>Drag & drop your image here</p>
                                    <span>or</span>
                                    <label className="file-input-label">
                                        <i className="fas fa-folder-open"></i> Browse Files
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                        />
                                    </label>
                                </>
                            )}
                        </div>

                        {/* Description Textarea */}
                        <div className="description-area">
                            <label htmlFor="description">
                                <i className="fas fa-edit"></i> Description (optional)
                            </label>
                            <textarea
                                id="description"
                                rows="3"
                                placeholder="Add any additional information about the crop or symptoms..."
                                value={description}
                                onChange={handleDescriptionChange}
                            ></textarea>
                        </div>

                        {/* Action Buttons */}
                        <div className="action-buttons">
                            <button
                                className="btn-analyze"
                                onClick={handleAnalyze}
                                disabled={loading || !selectedImage}
                            >
                                {loading ? (
                                    <>
                                        <i className="fas fa-spinner fa-spin"></i> Analyzing...
                                    </>
                                ) : (
                                    <>
                                        <i className="fas fa-stethoscope"></i> Analyze
                                    </>
                                )}
                            </button>
                            <button className="btn-reset" onClick={handleReset}>
                                <i className="fas fa-undo"></i> Reset
                            </button>
                        </div>

                        {error && (
                            <div className="error-msg">
                                <i className="fas fa-exclamation-circle"></i> {error}
                            </div>
                        )}
                    </div>

                    {/* RIGHT: Results */}
                    <div className="results-card glass">
                        <h2>
                            <i className="fas fa-clipboard-list"></i> Analysis Results
                        </h2>

                        {result ? (
                            <div className="result-content">
                                <div className="result-item disease">
                                    <div className="item-icon">
                                        <i className="fas fa-biohazard"></i>
                                    </div>
                                    <div className="item-details">
                                        <span className="label">Detected Disease</span>
                                        <span className="value">{result.disease}</span>
                                    </div>
                                </div>

                                <div className="result-item cause">
                                    <div className="item-icon">
                                        <i className="fas fa-flask"></i>
                                    </div>
                                    <div className="item-details">
                                        <span className="label">Cause</span>
                                        <span className="value">{result.cause}</span>
                                    </div>
                                </div>

                                <div className="result-item treatment">
                                    <div className="item-icon">
                                        <i className="fas fa-syringe"></i>
                                    </div>
                                    <div className="item-details">
                                        <span className="label">Treatment</span>
                                        <span className="value">{result.treatment}</span>
                                    </div>
                                </div>

                                <div className="result-item prevention">
                                    <div className="item-icon">
                                        <i className="fas fa-shield-alt"></i>
                                    </div>
                                    <div className="item-details">
                                        <span className="label">Prevention</span>
                                        <span className="value">{result.prevention}</span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="no-result">
                                <i className="fas fa-search"></i>
                                <p>Upload an image and click <strong>Analyze</strong> to see results</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* ===== FOOTER NOTE ===== */}
                <div className="detection-footer-note glass">
                    <div className="note-icon">
                        <i className="fas fa-robot"></i>
                    </div>
                    <div className="note-text">
                        <p>
                            Powered by advanced AI models. Results are for informational purposes only.
                            Always consult a local agricultural expert for critical decisions.
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default DiseaseDetection;