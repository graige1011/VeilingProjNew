import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./components/Home";
import Contact from "./components/Contact";
import Over from "./components/Over";
import ProductList from "./components/ProductList";

import Register from "./auth/Register";
import Login from "./auth/Login";
import Dashboard from "./components/Dashboard";
import SupplierDashboard from "./components/supplierDashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login state on refresh
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setIsLoggedIn(false);
    alert("You are logged out!");
  }

  const role = localStorage.getItem("role"); // 👈 super easy

  return (
    <Router>
      {/* NAVBAR */}
      <nav
        style={{
          padding: "20px",
          background: "#2c7a3f",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ color: "white" }}>🌿 VeilingKlok</h2>

        <ul
          style={{
            display: "flex",
            listStyle: "none",
            gap: "20px",
            margin: 0,
            padding: 0,
          }}
        >
          <li>
            <Link style={{ color: "white" }} to="/">
              Home
            </Link>
          </li>
          <li>
            <Link style={{ color: "white" }} to="/over">
              Over ons
            </Link>
          </li>
          <li>
            <Link style={{ color: "white" }} to="/contact">
              Contact
            </Link>
          </li>
          <li>
            <Link style={{ color: "white" }} to="/products">
              Producten
            </Link>
          </li>

          {/* LOGIN / REGISTER / LOGOUT */}
          {!isLoggedIn ? (
            <>
              <li>
                <Link style={{ color: "white" }} to="/login">
                  Login
                </Link>
              </li>
              <li>
                <Link style={{ color: "white" }} to="/register">
                  Register
                </Link>
              </li>
            </>
          ) : (
            <>
              {/* Supplier dashboard link */}
              {role === "supplier" && (
                <li>
                  <Link style={{ color: "white" }} to="/supplier">
                    Supplier Dashboard
                  </Link>
                </li>
              )}

              <li
                onClick={handleLogout}
                style={{ color: "white", cursor: "pointer" }}
              >
                Logout
              </li>
            </>
          )}
        </ul>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/over" element={<Over />} />
        <Route path="/products" element={<ProductList />} />

        {/* AUTH ROUTES */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Supplier */}
        <Route path="/supplier" element={<SupplierDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
