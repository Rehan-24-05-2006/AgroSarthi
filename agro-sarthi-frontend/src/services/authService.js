import { post } from "./api";

const API_URL = "http://localhost:8080";

export const loginUser = async (email, password) => {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data?.message || "Login failed");
    return data;
};

export const registerUser = async (name, email, password) => {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data?.message || "Registration failed");
    return data;
};

export const generateOtp = async (email) => {
    const response = await fetch(`${API_URL}/auth/otp-generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
    });
    if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data?.message || "Failed to generate OTP");
    }
    return await response.json().catch(() => ({}));
};

export const verifyOtp = async (otp, email) => {
    const response = await fetch(`${API_URL}/auth/otp-varify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otp, email }),
    });
    if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data?.message || "OTP verification failed");
    }
    return await response.json().catch(() => ({}));
};

export const regenerateOtp = async (name, email, password) => {
    const response = await fetch(`${API_URL}/auth/otp-regenerate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
    });
    if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data?.message || "Failed to resend OTP");
    }
    return await response.json().catch(() => ({}));
};