import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "../styles/register.css";
import { apiUrl } from "../services/api";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [pendingUser, setPendingUser] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(apiUrl("/api/auth/register"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.message || "Registration failed. Please try again.");
      }

      setPendingUser(data);
      setOtp("");
    } catch (error) {
      setError(error.message || "Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(apiUrl("/api/auth/verify-otp"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), otp: otp.trim() }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.message || "The OTP could not be verified.");
      }

      login(pendingUser);
      setShowWelcome(true);
      window.setTimeout(() => {
        navigate("/", { replace: true });
      }, 1800);
    } catch (verificationError) {
      setError(verificationError.message || "The OTP could not be verified.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="register-container">
      {showWelcome && (
        <div className="register-success-toast" role="status" aria-live="polite">
          <span className="register-success-icon" aria-hidden="true">✓</span>
          <div>
            <strong>OTP verified</strong>
            <p>Welcome to Orvexa, {pendingUser?.name || "new member"}!</p>
          </div>
        </div>
      )}
      <h2>{pendingUser ? "Verify your email" : "Register"}</h2>
      {pendingUser ? (
        <>
          <form onSubmit={handleVerifyOtp} className="register-form">
            <p className="register-status">
              Enter the 6-digit Welcome OTP sent to <strong>{email}</strong>.
            </p>
            <label htmlFor="otp">Welcome OTP</label>
            <input
              type="text"
              id="otp"
              name="otp"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              maxLength="6"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
            {error && <p className="register-error" role="alert">{error}</p>}
            <button type="submit" className="register-button" disabled={isSubmitting}>
              {isSubmitting ? "Verifying..." : "Verify email"}
            </button>
          </form>
          <p>
            Wrong email? <button type="button" className="register-text-button" onClick={() => { setPendingUser(null); setOtp(""); setError(""); }}>Change details</button>
          </p>
        </>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="register-form">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && <p className="register-error" role="alert">{error}</p>}
            <button type="submit" className="register-button" disabled={isSubmitting}>
              {isSubmitting ? "Creating account..." : "Register"}
            </button>
          </form>
          <p>
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </>
      )}
    </div>
  );
};

export default Register;
