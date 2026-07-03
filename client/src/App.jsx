import { useState, useEffect } from "react";
import ContactForm from "./components/ContactForm";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import { isAuthenticated } from "./services/auth.service";

function App() {
  const [view, setView] = useState("contact"); // contact | login | dashboard

  // Check auth session on mount
  useEffect(() => {
    if (isAuthenticated()) {
      setView("dashboard");
    }
  }, []);

  if (view === "dashboard") {
    return (
      <main className="app">
        <AdminDashboard
          onLogout={() => setView("contact")}
          onGoToForm={() => setView("contact")}
        />
      </main>
    );
  }

  if (view === "login") {
    return (
      <main className="app">
        <section
          className="container"
          style={{
            gridTemplateColumns: "1fr",
            justifyContent: "center",
            justifyItems: "center",
          }}
        >
          <AdminLogin
            onLoginSuccess={() => setView("dashboard")}
            onBack={() => setView("contact")}
          />
        </section>
      </main>
    );
  }

  return (
    <main className="app">
      <section className="container">
        <div className="hero">
          <p className="badge">Production Ready Contact Portal</p>

          <h1>
            Secure Contact
            <br />
            Portal
          </h1>

          <p className="subtitle">
            A simple production-ready contact form demonstrating React,
            Express, MongoDB, Zod Validation, Rate Limiting, Morgan,
            Winston Logging, Helmet, and Cloudflare deployment.
          </p>
        </div>

        <ContactForm />

        <div className="admin-portal-link-wrapper">
          <button
            onClick={() => setView("login")}
            className="admin-portal-link"
          >
            Admin Portal Login
          </button>
        </div>
      </section>
    </main>
  );
}

export default App;