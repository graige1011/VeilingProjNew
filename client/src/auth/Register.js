import React, { useState } from "react";
import axios from "axios";
import "./auth.css";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("buyer"); // default

  async function handleRegister(e) {
    e.preventDefault();

    await axios.post("http://localhost:5049/api/Auth/register", {
      email,
      password,
      role
    });

    alert("Account created!");
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>

        <form onSubmit={handleRegister}>
          <input
            className="auth-input"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="auth-input"
            placeholder="Password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* ROLE SELECTOR */}
          <select 
            className="auth-input"
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="buyer">Buyer</option>
            <option value="supplier">Supplier</option>
          </select>

          <button className="auth-button">Create Account</button>
        </form>

        <a href="/login" className="auth-link">Already have an account?</a>
      </div>
    </div>
  );
}
