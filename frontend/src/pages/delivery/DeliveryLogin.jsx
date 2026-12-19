import './DeliveryLogin.css';
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useDeliveryAuth } from "../../context/DeliveryAuthContext";
import Loader from "../../components/Loader";
import Reveal from "../../components/Reveal";
import banner from "../../assets/slider1.png";
import "./DeliveryLogin.css";

const DeliveryLogin = () => {
  const { deliveryAgent, loading, login } = useDeliveryAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Wait until we know whether the agent is already logged in
  if (loading) return <Loader text="Please wait..." />;
  if (deliveryAgent) return <Navigate to="/delivery/dashboard" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(email.trim(), password);
      navigate("/delivery/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <main className="dl-page">
      <section className="dl-brand" style={{ backgroundImage: `url(${banner})` }}>
        <div className="dl-brand-text">
          <Link to="/" className="dl-logo">fire <span>&amp;</span> Kitchen</Link>
          <h1>Delivery partner login</h1>
          <p>Sign in to see your orders and deliver them on time.</p>
        </div>
      </section>

      <section className="dl-form-side">
        <Reveal className="dl-card">
          <h2>Welcome back</h2>
          <p className="dl-sub">Enter your email and password to continue.</p>

          <form onSubmit={handleSubmit}>
            <label>
              Email
              <input
                type="email"
                autoComplete="username"
                inputMode="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label>
              Password
              <div className="dl-password">
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            {error && <p className="dl-error" role="alert">{error}</p>}

            <button type="submit" className="dl-submit" disabled={submitting}>
              {submitting ? (<><span className="spinner" aria-hidden="true" /> Signing in...</>) : "Sign in"}
            </button>
          </form>

          <Link to="/" className="dl-back">← Back to website</Link>
        </Reveal>
      </section>
    </main>
  );
};

export default DeliveryLogin;