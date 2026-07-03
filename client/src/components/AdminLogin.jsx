import { useState } from "react";
import { login } from "../services/auth.service";

function AdminLogin({ onLoginSuccess, onBack }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear errors when typing
    setError("");
    setFieldErrors((prev) => prev.filter((err) => err.field !== name));
  };

  const getFieldError = (fieldName) => {
    return fieldErrors.find((err) => err.field === fieldName)?.message;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setFieldErrors([]);

    // Client-side quick checks
    if (!formData.email) {
      setFieldErrors((prev) => [...prev, { field: "email", message: "Email is required." }]);
      setLoading(false);
      return;
    }
    if (!formData.password) {
      setFieldErrors((prev) => [...prev, { field: "password", message: "Password is required." }]);
      setLoading(false);
      return;
    }

    try {
      await login(formData);
      onLoginSuccess();
    } catch (err) {
      if (err.errors) {
        setFieldErrors(err.errors);
      }
      setError(err.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-card login-card">
      <h2>Admin Login</h2>
      <p className="form-description">
        Access the administrator dashboard to manage contact messages.
      </p>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="admin@enclave.com"
            value={formData.email}
            onChange={handleChange}
            disabled={loading}
          />
          {getFieldError("email") && (
            <small className="error-text">{getFieldError("email")}</small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            disabled={loading}
          />
          {getFieldError("password") && (
            <small className="error-text">{getFieldError("password")}</small>
          )}
        </div>

        <div className="button-group" style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
          <button className="submit-btn" type="submit" disabled={loading} style={{ flex: 1 }}>
            {loading ? "Logging in..." : "Login"}
          </button>
          <button
            type="button"
            onClick={onBack}
            className="submit-btn secondary-btn"
            style={{
              background: "#ffffff",
              color: "#111111",
              border: "3px solid #111111",
              width: "auto",
              padding: "0 24px",
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AdminLogin;
