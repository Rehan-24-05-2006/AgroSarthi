// src/pages/Register.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./style/Register.css";
import {
    registerUser,
    generateOtp,
    verifyOtp,
    regenerateOtp,
} from "../services/authService";

function Register() {
    const navigate = useNavigate();

    // Step 1: User details
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Step 2: OTP verification
    const [otp, setOtp] = useState("");
    const [otpStep, setOtpStep] = useState(false);
    const [otpError, setOtpError] = useState("");
    const [otpSuccess, setOtpSuccess] = useState(false);

    // UI states
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [otpLoading, setOtpLoading] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);
    const [countdown, setCountdown] = useState(0);

    // Check if already logged in
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            navigate("/dashboard", { replace: true });
        }
    }, [navigate]);

    // Countdown timer for OTP resend
    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");

        if (!name.trim()) {
            setError("Please enter your full name");
            return;
        }
        if (!email.trim()) {
            setError("Please enter your email address");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }
        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setLoading(true);
        try {
            await generateOtp(email);
            setOtpStep(true);
            setCountdown(60);
            setLoading(false);
        } catch (error) {
            console.error("OTP Generation Error:", error);
            setError(error.message || "Failed to send OTP. Please try again.");
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setOtpError("");
        setOtpLoading(true);

        try {
            await verifyOtp(otp, email);
            const result = await registerUser(name, email, password);
            if (result === true || result?.success === true) {
                setOtpSuccess(true);
                setOtpLoading(false);
                setTimeout(() => {
                    navigate("/login", {
                        replace: true,
                        state: { message: "Registration successful! Please login." },
                    });
                }, 1500);
            } else {
                throw new Error("Registration failed. Please try again.");
            }
        } catch (error) {
            console.error("Verification/Registration Error:", error);
            setOtpError(error.message || "OTP verification failed. Please try again.");
            setOtpLoading(false);
        }
    };

    const handleResendOtp = async () => {
        if (countdown > 0) return;
        setResendLoading(true);
        setOtpError("");
        try {
            await regenerateOtp(name, email, password);
            setCountdown(60);
            setOtpError("✅ OTP resent successfully! Check your email.");
            setTimeout(() => setOtpError(""), 4000);
        } catch (error) {
            console.error("Resend OTP Error:", error);
            setOtpError(error.message || "Failed to resend OTP. Please try again.");
        } finally {
            setResendLoading(false);
        }
    };

    // Success view
    if (otpSuccess) {
        return (
            <div className="register-page">
                <div className="register-card success-card">
                    <div className="success-icon">
                        <i className="fas fa-check-circle"></i>
                    </div>
                    <h2>Welcome to AgroSarthi! 🎉</h2>
                    <p>Your account has been created successfully.</p>
                    <p className="redirect-text">Redirecting to login...</p>
                    <div className="success-spinner"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="register-page">
            <div className="register-container">
                {/* ===== LEFT SIDE – BRANDING ===== */}
                <div className="register-left">
                    <div className="brand">
                        <div className="brand-icon">
                            <i className="fas fa-leaf"></i>
                        </div>
                        <span>Agro<span>Sarthi</span></span>
                    </div>

                    <div className="register-hero">
                        <h1>
                            Join the
                            <br />
                            <span>Farming Revolution</span>
                        </h1>
                        <p>
                            Create your account and unlock AI-powered farming
                            insights, weather forecasts, and crop advisory.
                        </p>
                        <div className="register-stats">
                            <div className="stat">
                                <span className="stat-number">10K+</span>
                                <span className="stat-label">Farmers</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">500+</span>
                                <span className="stat-label">Crops</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">98%</span>
                                <span className="stat-label">Satisfaction</span>
                            </div>
                        </div>
                    </div>

                    <div className="register-left-footer">
                        <span>© {new Date().getFullYear()} AgroSarthi</span>
                        <span>v2.0</span>
                    </div>
                </div>

                {/* ===== RIGHT SIDE – FORM ===== */}
                <div className="register-right">
                    <div className="register-card glass">
                        <div className="mobile-logo">AgroSarthi</div>

                        <div className="card-header">
                            <h2>{otpStep ? "Verify Your Email" : "Create Account"}</h2>
                            <p className="register-subtitle">
                                {otpStep
                                    ? `We've sent a 6-digit OTP to ${email}`
                                    : "Start your journey with AgroSarthi today"}
                            </p>
                        </div>

                        {/* Error messages */}
                        {error && (
                            <div className="register-error">
                                <i className="fas fa-exclamation-circle"></i>
                                {error}
                            </div>
                        )}
                        {otpError && (
                            <div
                                className={`register-error ${otpError.includes("✅") ? "success" : ""}`}
                            >
                                <i
                                    className={`fas ${otpError.includes("✅") ? "fa-check-circle" : "fa-exclamation-circle"
                                        }`}
                                ></i>
                                {otpError}
                            </div>
                        )}

                        {!otpStep ? (
                            // ===== STEP 1: USER DETAILS =====
                            <form onSubmit={handleRegister}>
                                <div className="input-group">
                                    <label htmlFor="name">Full Name</label>
                                    <div className="input-wrapper">
                                        <span className="input-icon">
                                            <i className="fas fa-user"></i>
                                        </span>
                                        <input
                                            id="name"
                                            type="text"
                                            placeholder="Enter your full name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required
                                            autoComplete="name"
                                        />
                                    </div>
                                </div>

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
                                        />
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label htmlFor="password">Password</label>
                                    <div className="input-wrapper">
                                        <span className="input-icon">
                                            <i className="fas fa-lock"></i>
                                        </span>
                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Create a password (min 6 chars)"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            autoComplete="new-password"
                                        />
                                        <button
                                            type="button"
                                            className="show-password"
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label="Toggle password visibility"
                                        >
                                            <i
                                                className={
                                                    showPassword ? "fas fa-eye-slash" : "fas fa-eye"
                                                }
                                            ></i>
                                        </button>
                                    </div>
                                </div>

                                <div className="input-group">
                                    <label htmlFor="confirmPassword">Confirm Password</label>
                                    <div className="input-wrapper">
                                        <span className="input-icon">
                                            <i className="fas fa-check-circle"></i>
                                        </span>
                                        <input
                                            id="confirmPassword"
                                            type={showConfirmPassword ? "text" : "password"}
                                            placeholder="Confirm your password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                            autoComplete="new-password"
                                        />
                                        <button
                                            type="button"
                                            className="show-password"
                                            onClick={() =>
                                                setShowConfirmPassword(!showConfirmPassword)
                                            }
                                            aria-label="Toggle password visibility"
                                        >
                                            <i
                                                className={
                                                    showConfirmPassword
                                                        ? "fas fa-eye-slash"
                                                        : "fas fa-eye"
                                                }
                                            ></i>
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="register-button"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner"></span>
                                            Sending OTP...
                                        </>
                                    ) : (
                                        <>
                                            Register
                                            <i className="fas fa-arrow-right"></i>
                                        </>
                                    )}
                                </button>
                            </form>
                        ) : (
                            // ===== STEP 2: OTP VERIFICATION =====
                            <form onSubmit={handleVerifyOtp}>
                                <div className="input-group">
                                    <label htmlFor="otp">Enter OTP</label>
                                    <div className="input-wrapper otp-wrapper">
                                        <span className="input-icon">
                                            <i className="fas fa-shield-alt"></i>
                                        </span>
                                        <input
                                            id="otp"
                                            type="text"
                                            placeholder="Enter 6-digit OTP"
                                            value={otp}
                                            onChange={(e) =>
                                                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                                            }
                                            required
                                            maxLength="6"
                                            autoFocus
                                            className="otp-input"
                                        />
                                    </div>
                                    <div className="otp-hint">
                                        <span>Didn't receive OTP?</span>
                                        <button
                                            type="button"
                                            className="resend-otp"
                                            onClick={handleResendOtp}
                                            disabled={countdown > 0 || resendLoading}
                                        >
                                            {resendLoading ? (
                                                <span className="spinner small"></span>
                                            ) : countdown > 0 ? (
                                                `Resend in ${countdown}s`
                                            ) : (
                                                "Resend OTP"
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="register-button verify-button"
                                    disabled={otpLoading || otp.length < 6}
                                >
                                    {otpLoading ? (
                                        <>
                                            <span className="spinner"></span>
                                            Verifying...
                                        </>
                                    ) : (
                                        <>
                                            Verify & Register
                                            <i className="fas fa-check"></i>
                                        </>
                                    )}
                                </button>

                                <button
                                    type="button"
                                    className="back-button"
                                    onClick={() => {
                                        setOtpStep(false);
                                        setOtpError("");
                                        setOtp("");
                                    }}
                                >
                                    <i className="fas fa-arrow-left"></i>
                                    Back to details
                                </button>
                            </form>
                        )}

                        <div className="divider">
                            <span>OR</span>
                        </div>

                        <button className="google-button" type="button">
                            <span className="google-icon">
                                <svg viewBox="0 0 24 24" width="20" height="20">
                                    <path
                                        fill="#4285F4"
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    />
                                    <path
                                        fill="#34A853"
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    />
                                    <path
                                        fill="#FBBC05"
                                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    />
                                    <path
                                        fill="#EA4335"
                                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    />
                                </svg>
                            </span>
                            Continue with Google
                        </button>

                        <p className="login-text">
                            Already have an account? <Link to="/login">Sign In</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;