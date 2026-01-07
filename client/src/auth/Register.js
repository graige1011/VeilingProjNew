import React, { useState } from "react";
import axios from "axios";
import "./auth.css";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("buyer"); // standaard

  async function handleRegister(e) {
    e.preventDefault();

    await axios.post("http://localhost:5049/api/Auth/register", {
      email,
      password,
      role
    });

    alert("Account aangemaakt!");
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Account aanmaken</h2>

        <form onSubmit={handleRegister}>
          <input
            className="auth-input"
            placeholder="E-mailadres"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="auth-input"
            placeholder="Wachtwoord"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* ROLSELECTIE */}
          <select 
            className="auth-input"
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="buyer">Koper</option>
            <option value="supplier">Leverancier</option>
            <option value="veilingmeester">Veilingmeester</option>
          </select>

          <button className="auth-button">Account aanmaken</button>
        </form>

        <a href="/login" className="auth-link">Heb je al een account?</a>
      </div>
    </div>
  );
}
