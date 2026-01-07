import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5049/api/Auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      window.dispatchEvent(new Event("storage"));

      alert("Je bent succesvol ingelogd!");

      if (res.data.role === "supplier") {
        navigate("/supplier");
      } else if (res.data.role === "veilingmeester") {
        navigate("/meester");
      } else {
        navigate("/");
      }

    } catch (err) {
      alert("Inloggen mislukt. Controleer je e-mail en wachtwoord.");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Inloggen</h2>

        <form onSubmit={handleLogin} className="auth-form">
          <label className="auth-label" htmlFor="email">E-mailadres</label>
          <input
            id="email"
            className="auth-input"
            placeholder="Vul je e-mailadres in"
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="auth-label" htmlFor="password">Wachtwoord</label>
          <input
            id="password"
            className="auth-input"
            placeholder="Vul je wachtwoord in"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="auth-button">Inloggen</button>
        </form>

        <a href="/register" className="auth-link">Nog geen account? Maak er één aan</a>
      </div>
    </div>
  );
}
