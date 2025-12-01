import React, { useState, useEffect } from "react";
import axios from "axios";
import "./supplier.css";

export default function SupplierDashboard() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [startPrice, setStartPrice] = useState("");

  // 🔵 Load products when page opens
  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    const res = await axios.get("http://localhost:5049/api/Product");
    setProducts(res.data);
  }

  // 🟢 Add new product
  async function handleAddProduct(e) {
    e.preventDefault();

    if (!name || !description || !startPrice) {
      alert("Please fill in all fields");
      return;
    }

    await axios.post("http://localhost:5049/api/Product", {
      name,
      description,
      startPrice: parseFloat(startPrice)
    });

    alert("Product added!");

    // Clear input fields
    setName("");
    setDescription("");
    setStartPrice("");

    // Refresh product list
    loadProducts();
  }

  return (
    <div className="supplier-container">
      
      <h1 className="supplier-title">Supplier Dashboard</h1>
      <p className="supplier-subtitle">Manage your products</p>

      {/* ---------- ADD PRODUCT FORM ---------- */}
      <div className="supplier-card">
        <h2>Add New Product</h2>

        <form onSubmit={handleAddProduct} className="supplier-form">
          <input
            placeholder="Product Name"
            className="supplier-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            placeholder="Description"
            className="supplier-input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            placeholder="Starting Price (€)"
            className="supplier-input"
            type="number"
            value={startPrice}
            onChange={(e) => setStartPrice(e.target.value)}
          />

          <button className="supplier-button">Add Product</button>
        </form>
      </div>

      {/* ---------- PRODUCT LIST ---------- */}
      <div className="supplier-card">
        <h2>Your Products</h2>

        {products.length === 0 ? (
          <p>No products added yet.</p>
        ) : (
          <div className="product-list">
            {products.map((p) => (
              <div className="product-item" key={p.id}>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <span className="product-price">€ {p.startPrice}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
