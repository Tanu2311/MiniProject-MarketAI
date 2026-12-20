import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./auth.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const email = formData.email.trim().toLowerCase();

    if (!EMAIL_REGEX.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!PASSWORD_REGEX.test(formData.password)) {
      setError("Password must be 8+ characters and include uppercase, lowercase, number and special character.");
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/register", { ...formData, email });
      alert("Registration successful! Please login.");
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>MarketAI</h1>
        <p className="auth-subtitle">Create your account</p>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <label htmlFor="register-name">Full Name</label>
          <input id="register-name" type="text" name="name" autoComplete="name"
            placeholder="Enter your name" value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />

          <label htmlFor="register-email">Email Address</label>
          <input id="register-email" type="email" name="email" autoComplete="email"
            placeholder="Enter your email" value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />

          <label htmlFor="register-password">Password</label>
          <input id="register-password" type="password" name="password"
            autoComplete="new-password" placeholder="Create a strong password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            minLength={8} required />
          <div className="password-hint">
            8+ characters with uppercase, lowercase, number and special character.
          </div>

          <button type="submit" disabled={loading}>{loading ? "Creating account..." : "Register"}</button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}
