
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowRight, Sparkles } from "lucide-react";
import api from "../services/api";
import "./auth.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const email = formData.email.trim().toLowerCase();

    if (!EMAIL_REGEX.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        ...formData,
        email
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      window.dispatchEvent(new Event("auth-change"));
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Login failed. Please check your details."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-screen">

      <section className="login-left">

        <header className="login-header">
          <Link to="/login" className="login-brand">
            <span className="login-brand-icon">
              <svg viewBox="0 0 100 100" className="marketai-orbit-logo">
  <ellipse cx="50" cy="50" rx="43" ry="17"
    transform="rotate(-15 50 50)" />
  <ellipse cx="50" cy="50" rx="43" ry="17"
    transform="rotate(55 50 50)" />
  <ellipse cx="50" cy="50" rx="43" ry="17"
    transform="rotate(-55 50 50)" />

  <path
    d="M50 27 C55 42 58 45 73 50 C58 55 55 58 50 73 C45 58 42 55 27 50 C42 45 45 42 50 27Z"
    className="orbit-logo-star"
  />

  <circle cx="13" cy="42" r="2.5" />
  <circle cx="79" cy="16" r="2.5" />
  <circle cx="87" cy="68" r="2" />
</svg>
            </span>
            <span>Market<span>AI</span></span>
          </Link>

          <Link to="/register" className="login-back-link">
            Create account <ArrowRight size={15} />
          </Link>
        </header>

        <div className="login-form-area">

          <div className="login-heading">
            <span className="login-eyebrow">YOUR WORKSPACE</span>
            <h1>Welcome back</h1>
            <p>Log in to pick up where you left off.</p>
          </div>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">

            <label htmlFor="login-email">Work email</label>

            <input
              id="login-email"
              type="email"
              autoComplete="email"
              name="email"
              placeholder="you@company.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />

            <div className="login-password-heading">
              <label htmlFor="login-password">Password</label>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <div className="login-password-wrap">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                required
              />

              <button
                type="button"
                className="login-eye-button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Log in"}
              {!loading && <ArrowRight size={19} />}
            </button>

          </form>

          <p className="login-register-text">
            New to MarketAI?
            <Link to="/register">Create an account</Link>
          </p>

        </div>

        <footer className="login-footer">
          <span>© 2026 MarketAI</span>
          <div>
            <a href="#privacy">Privacy</a>
            <span>·</span>
            <a href="#terms">Terms</a>
          </div>
        </footer>

      </section>

      <aside className="login-right">

        <div className="login-panel-label">
          THE MARKETING OS
        </div>

        <div className="login-artwork">
          <div className="login-orbit orbit-one"></div>
          <div className="login-orbit orbit-two"></div>
          <div className="login-orbit orbit-three"></div>

          <span className="login-orbit-dot dot-one"></span>
          <span className="login-orbit-dot dot-two"></span>
          <span className="login-orbit-dot dot-three"></span>
          <span className="login-orbit-dot dot-four"></span>

          <div className="login-star">
            ✦
          </div>
        </div>

        <div className="login-promo-copy">
          <span className="login-promo-tag">
            <Sparkles size={14} /> SMARTER MARKETING
          </span>

          <h2>
            From signal<br />
            to strategy.
          </h2>

          <p>Smarter Marketing, Powered by AI</p>
        </div>

        <div className="login-panel-glow"></div>

      </aside>

    </div>
  );
}
