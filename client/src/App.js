import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./components/Home";
import Contact from "./components/Contact";
import Over from "./components/Over";
import ProductList from "./components/ProductList";

import Register from "./auth/Register";
import Login from "./auth/Login";
import SupplierDashboard from "./components/supplierDashboard";
import VeilingMeesterDashboard from "./components/VeilingMeesterDashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(localStorage.getItem("role") || "");

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      const storedRole = localStorage.getItem("role");
      setIsLoggedIn(!!token);
      setRole(storedRole || "");
    };

    checkAuth();
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setIsLoggedIn(false);
    setRole("");
    window.dispatchEvent(new Event("storage"));
    alert("Je bent uitgelogd.");
  }

  return (
    <Router>
      {/* NAVIGATIEBALK */}
      <nav
        style={{
          padding: "20px",
          background: "#2c7a3f",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ color: "white" }}>🌿 BloomBid</h2>

        <ul
          style={{
            display: "flex",
            listStyle: "none",
            gap: "20px",
            margin: 0,
            padding: 0,
          }}
        >
          <li><Link style={{ color: "white" }} to="/">Home</Link></li>
          <li><Link style={{ color: "white" }} to="/over">Over ons</Link></li>
          <li><Link style={{ color: "white" }} to="/contact">Contact</Link></li>
          <li><Link style={{ color: "white" }} to="/products">Producten</Link></li>

          {!isLoggedIn ? (
            <>
              <li><Link style={{ color: "white" }} to="/login">Inloggen</Link></li>
              <li><Link style={{ color: "white" }} to="/register">Account aanmaken</Link></li>
            </>
          ) : (
            <>
              {role === "supplier" && (
                <li>
                  <Link style={{ color: "white" }} to="/supplier">
                    Leveranciersportaal
                  </Link>
                </li>
              )}

              {role === "veilingmeester" && (
                <li>
                  <Link style={{ color: "white" }} to="/meester">
                    Veilingmeester
                  </Link>
                </li>
              )}

              <li
                onClick={handleLogout}
                style={{ color: "white", cursor: "pointer" }}
              >
                Uitloggen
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
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/supplier" element={<SupplierDashboard />} />
        <Route path="/meester" element={<VeilingMeesterDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
