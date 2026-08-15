import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./style/Login.css";
import { loginUser } from "../services/authService";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    const handleLogin = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const data = await loginUser(
                email,
                password
            );

            console.log("Login Success:", data);

            navigate("/dashboard", {
                replace: true
            });

        } catch (error) {

            console.error("Login Error:", error);

            setError(
                error.message || "Login failed"
            );

        } finally {

            setLoading(false);

        }
    };


    return (
        <div className="login-page">

            {/* ===== LEFT SIDE ===== */}

            <div className="login-left">

                <div className="brand">

                    <div className="brand-icon">
                        A
                    </div>

                    <span>
                        AgroSarthi
                    </span>

                </div>


                <div className="welcome-content">

                    <h1>
                        Smart Farming,
                        <br />
                        <span>
                            Better Future.
                        </span>
                    </h1>


                    <p>
                        Your intelligent farming assistant for crop advice,
                        weather insights and smarter agricultural decisions.
                    </p>


                    <div className="features">

                        <div className="feature">

                            <div className="feature-icon">

                                <i className="fas fa-seedling"></i>

                            </div>

                            <div>

                                <h3>
                                    Smart Crop Advisory
                                </h3>

                                <p>
                                    AI-powered recommendations for your crops.
                                </p>

                            </div>

                        </div>


                        <div className="feature">

                            <div className="feature-icon">

                                <i className="fas fa-cloud-sun"></i>

                            </div>

                            <div>

                                <h3>
                                    Weather Insights
                                </h3>

                                <p>
                                    Stay updated with real-time weather conditions.
                                </p>

                            </div>

                        </div>


                        <div className="feature">

                            <div className="feature-icon">

                                <i className="fas fa-robot"></i>

                            </div>

                            <div>

                                <h3>
                                    AI Farming Assistant
                                </h3>

                                <p>
                                    Get personalized answers to your farming questions.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* ===== RIGHT SIDE ===== */}

            <div className="login-right">

                <div className="login-card">

                    <div className="mobile-logo">
                        AgroSarthi
                    </div>


                    <h2>
                        Welcome Back
                    </h2>


                    <p className="login-subtitle">
                        Login to continue to your farming dashboard
                    </p>


                    {/* ===== ERROR MESSAGE ===== */}

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}


                    <form onSubmit={handleLogin}>

                        {/* ===== EMAIL ===== */}

                        <div className="input-group">

                            <label htmlFor="email">
                                Email Address
                            </label>


                            <div className="input-wrapper">

                                <span className="input-icon">

                                    <i className="fas fa-envelope"></i>

                                </span>


                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    required
                                />

                            </div>

                        </div>


                        {/* ===== PASSWORD ===== */}

                        <div className="input-group">

                            <label htmlFor="password">
                                Password
                            </label>


                            <div className="input-wrapper">

                                <span className="input-icon">

                                    <i className="fas fa-lock"></i>

                                </span>


                                <input
                                    id="password"
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    required
                                />


                                <button
                                    type="button"
                                    className="show-password"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                    aria-label="Toggle password visibility"
                                >

                                    <i
                                        className={
                                            showPassword
                                                ? "fas fa-eye-slash"
                                                : "fas fa-eye"
                                        }
                                    ></i>

                                </button>

                            </div>

                        </div>


                        {/* ===== LOGIN OPTIONS ===== */}

                        <div className="login-options">

                            <label className="remember">

                                <input type="checkbox" />

                                <span>
                                    Remember me
                                </span>

                            </label>


                            <a href="/forgot-password">
                                Forgot Password?
                            </a>

                        </div>


                        {/* ===== LOGIN BUTTON ===== */}

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >

                            {loading
                                ? "Logging in..."
                                : "Login"
                            }


                            {!loading && (
                                <i className="fas fa-arrow-right"></i>
                            )}

                        </button>

                    </form>


                    {/* ===== DIVIDER ===== */}

                    <div className="divider">

                        <span>
                            OR
                        </span>

                    </div>


                    {/* ===== GOOGLE LOGIN ===== */}

                    <button className="google-button">

                        <span className="google-icon">

                            <i className="fab fa-google"></i>

                        </span>

                        Continue with Google

                    </button>


                    {/* ===== REGISTER ===== */}

                    <p className="register-text">

                        Don't have an account?

                        <a href="/register">
                            {" "}Create Account
                        </a>

                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;
