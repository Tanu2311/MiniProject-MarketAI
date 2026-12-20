
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import api from "../services/api";
import "./auth.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const runRequest = async (action) => {
    setError("");
    setMessage("");
    setLoading(true);

    try {
      await action();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const sendOtp = (e) => {
    e.preventDefault();

    const cleanEmail = email.trim().toLowerCase();

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setEmail(cleanEmail);

    runRequest(async () => {
      const response = await api.post("/auth/forgot-password", {
        email: cleanEmail
      });

      setMessage(response.data.message);
      setStep(2);
    });
  };

  const verifyOtp = (e) => {
    e.preventDefault();

    if (!/^\d{6}$/.test(otp)) {
      setError("Enter the 6-digit OTP sent to your email.");
      return;
    }

    runRequest(async () => {
      const response = await api.post("/auth/verify-reset-otp", {
        email,
        otp
      });

      setResetToken(response.data.resetToken);
      setMessage("Email OTP verified. Create your new password.");
      setStep(3);
    });
  };

  const resetPassword = (e) => {
    e.preventDefault();

    if (!PASSWORD_REGEX.test(password)) {
      setError(
        "Password must be 8+ characters and include uppercase, lowercase, number and special character."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    runRequest(async () => {
      const response = await api.post("/auth/reset-password", {
        resetToken,
        password
      });

      setMessage(response.data.message);
      setStep(4);
    });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        
        <div className="auth-brand-row">
          <div className="auth-brand-icon">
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
          </div>


          <h1 className="auth-brand">
            <span className="auth-brand-market">Market</span>
            <span className="auth-brand-ai">AI</span>
          </h1>
        </div>

        <p className="auth-subtitle">
          Reset your password securely
        </p>

        {error && <div className="auth-error">{error}</div>}
        {message && <div className="auth-success">{message}</div>}

        {step === 1 && (
          <form onSubmit={sendOtp}>
            <label htmlFor="forgot-email">Registered email address</label>

            <input
              id="forgot-email"
              type="email"
              autoComplete="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={verifyOtp}>
            <label htmlFor="reset-otp">6-digit OTP</label>

            <input
              id="reset-otp"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              type="button"
              className="auth-secondary-button"
              disabled={loading}
              onClick={() => {
                setStep(1);
                setOtp("");
                setMessage("");
              }}
            >
              Change email
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={resetPassword}>
            <label htmlFor="new-password">New password</label>

            <input
              id="new-password"
              type="password"
              autoComplete="new-password"
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <label htmlFor="confirm-password">Confirm new password</label>

            <input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <div className="password-hint">
              8+ characters with uppercase, lowercase, number and special character.
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Updating password..." : "Reset Password"}
            </button>
          </form>
        )}

        {step === 4 && (
          <button
            type="button"
            onClick={() => navigate("/login", { replace: true })}
          >
            Go to Login
          </button>
        )}

        {step !== 4 && (
          <p className="auth-switch">
            <Link to="/login">Back to Login</Link>
          </p>
        )}

      </div>
          

      {/* Big orange MarketAI atom logo */}
      <div className="auth-brand-art">
        <svg viewBox="0 0 500 500" className="auth-atom-logo">
          <g fill="none" stroke="#ff7900" strokeWidth="1.3" opacity=".65">
            <ellipse cx="250" cy="250" rx="190" ry="75"
              transform="rotate(-10 250 250)" />
            <ellipse cx="250" cy="250" rx="190" ry="75"
              transform="rotate(55 250 250)" />
            <ellipse cx="250" cy="250" rx="190" ry="75"
              transform="rotate(-55 250 250)" />
          </g>
          <path
            d="M250 180 Q264 236 306 250 Q264 264 250 320 Q236 264 194 250 Q236 236 250 180Z"
            fill="#ff7900"
          />
          <g fill="#ff7900">
            <circle cx="390" cy="115" r="7" />
            <circle cx="105" cy="320" r="6" />
            <circle cx="65" cy="190" r="6" fill="#ffc18b" />
            <circle cx="410" cy="310" r="5" />
          </g>
        </svg>
      </div>

    </div>
  );
}
 
