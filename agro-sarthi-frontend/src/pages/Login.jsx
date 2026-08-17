// src/pages/Login.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./style/Login.css";
import { loginUser } from "../services/authService";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    // Check if already logged in
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            navigate("/dashboard", { replace: true });
        }
    }, [navigate]);

    // Load remembered email on mount
    useEffect(() => {
        const savedEmail = localStorage.getItem("rememberEmail");
        if (savedEmail) {
            setEmail(savedEmail);
            setRememberMe(true);
        }
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = await loginUser(email, password);

            // Store token and user data
            localStorage.setItem("token", data.token);
            localStorage.setItem("userEmail", data.email);
            localStorage.setItem("userRole", data.role);

            if (rememberMe) {
                localStorage.setItem("rememberEmail", email);
            } else {
                localStorage.removeItem("rememberEmail");
            }

            console.log("Login Success:", data);

            if (data.role === "ADMIN") {
                navigate("/admin-dashboard", { replace: true });
            } else {
                navigate("/dashboard", { replace: true });
            }
        } catch (error) {
            console.error("Login Error:", error);
            setError(error.message || "Login failed. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            {/* ===== LEFT SIDE - BRANDING ===== */}
            <div className="login-left">
                <div className="brand">
                    <div className="brand-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 2L2 7l10 5 10-5-10-5z" />
                            <path d="M2 17l10 5 10-5" />
                            <path d="M2 12l10 5 10-5" />
                        </svg>
                    </div>
                    <span>AgroSarthi</span>
                </div>

                <div className="welcome-content">
                    <h1>
                        Smart Farming,
                        <br />
                        <span>Better Future.</span>
                    </h1>
                    <p className="welcome-desc">
                        Your intelligent farming assistant for crop advice,
                        weather insights and smarter agricultural decisions.
                    </p>

                    <div className="features">
                        <div className="feature">
                            <div className="feature-icon">
                                <i className="fas fa-seedling"></i>
                            </div>
                            <div>
                                <h3>Smart Crop Advisory</h3>
                                <p>AI-powered recommendations for your crops.</p>
                            </div>
                        </div>

                        <div className="feature">
                            <div className="feature-icon">
                                <i className="fas fa-cloud-sun"></i>
                            </div>
                            <div>
                                <h3>Weather Insights</h3>
                                <p>Stay updated with real-time weather conditions.</p>
                            </div>
                        </div>

                        <div className="feature">
                            <div className="feature-icon">
                                <i className="fas fa-robot"></i>
                            </div>
                            <div>
                                <h3>AI Farming Assistant</h3>
                                <p>Get personalized answers to your farming questions.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="login-footer">
                    <p>&copy; 2026 AgroSarthi. All rights reserved.</p>
                </div>
            </div>

            {/* ===== RIGHT SIDE - LOGIN FORM ===== */}
            <div className="login-right">
                <div className="login-card">
                    <div className="mobile-logo">AgroSarthi</div>

                    <div className="card-header">
                        <h2>Welcome Back</h2>
                        <p className="login-subtitle">
                            Login to continue to your farming dashboard
                        </p>
                    </div>

                    {error && (
                        <div className="login-error">
                            <i className="fas fa-exclamation-circle"></i>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin}>
                        {/* ===== EMAIL ===== */}
                        <div className="input-group">
                            <label htmlFor="email">Email Address</label>
                            <div className="input-wrapper">
                                <span className="input-icon">
                                    <i className="fas fa-envelope"></i>
                                </span>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    autoComplete="email"
                                    className={error ? "error" : ""}
                                />
                            </div>
                        </div>

                        {/* ===== PASSWORD ===== */}
                        <div className="input-group">
                            <label htmlFor="password">Password</label>
                            <div className="input-wrapper">
                                <span className="input-icon">
                                    <i className="fas fa-lock"></i>
                                </span>
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    autoComplete="current-password"
                                    className={error ? "error" : ""}
                                />
                                <button
                                    type="button"
                                    className="show-password"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label="Toggle password visibility"
                                >
                                    <i className={showPassword ? "fas fa-eye-slash" : "fas fa-eye"}></i>
                                </button>
                            </div>
                        </div>

                        {/* ===== LOGIN OPTIONS ===== */}
                        <div className="login-options">
                            <label className="remember">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                />
                                <span>Remember me</span>
                            </label>
                            <Link to="/forgot-password" className="forgot-link">
                                Forgot Password?
                            </Link>
                        </div>

                        {/* ===== LOGIN BUTTON ===== */}
                        <button type="submit" className="login-button" disabled={loading}>
                            {loading ? (
                                <>
                                    <span className="spinner"></span>
                                    Logging in...
                                </>
                            ) : (
                                <>
                                    Login
                                    <i className="fas fa-arrow-right"></i>
                                </>
                            )}
                        </button>
                    </form>

                    {/* ===== DIVIDER ===== */}
                    <div className="divider">
                        <span>OR</span>
                    </div>

                    {/* ===== GOOGLE LOGIN ===== */}
                    <button className="google-button" type="button">
                        <span className="google-icon">
                            <svg viewBox="0 0 24 24" width="20" height="20">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                        </span>
                        Continue with Google
                    </button>

                    {/* ===== REGISTER ===== */}
                    <p className="register-text">
                        Don't have an account? <Link to="/register">Create Account</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login;