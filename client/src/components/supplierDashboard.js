import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import "./supplier.css";

export default function SupplierDashboard() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    startPrice: 0,
  });

  const token = localStorage.getItem("token");

  // Decode token
  let supplierId = null;
  let role = null;

  if (token) {
    const payload = JSON.parse(atob(token.split(".")[1]));
    supplierId =
      payload[
        "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
      ];
    role =
      payload[
        "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
      ];
  }

  // ✅ Load ONLY the current supplier's products
  const loadProducts = useCallback(async () => {
    if (!supplierId) return;

    const res = await axios.get("http://localhost:5049/api/Product/mine", {
      headers: { Authorization: `Bearer ${token}` },
    });

    setProducts(res.data);
  }, [token, supplierId]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  async function addProduct(e) {
    e.preventDefault();

    await axios.post(
      "http://localhost:5049/api/Product/supplier-add",
      {
        name: newProduct.name,
        description: newProduct.description,
        startPrice: Number(newProduct.startPrice),
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    setNewProduct({ name: "", description: "", startPrice: 0 });
    loadProducts();
  }

  async function deleteProduct(id) {
    await axios.delete(`http://localhost:5049/api/Product/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    loadProducts();
  }

  if (role !== "supplier") {
    return (
      <div style={{ padding: 50 }}>
        <h1>You are not a supplier</h1>
      </div>
    );
  }

  return (
    <div className="supplier-container">
      <h1>Supplier Dashboard</h1>

      <h2>Add Product</h2>
      <form className="add-form" onSubmit={addProduct}>
        <input
          placeholder="Product name"
          value={newProduct.name}
          onChange={(e) =>
            setNewProduct({ ...newProduct, name: e.target.value })
          }
        />
        <input
          placeholder="Description"
          value={newProduct.description}
          onChange={(e) =>
            setNewProduct({ ...newProduct, description: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Start price"
          value={newProduct.startPrice}
          onChange={(e) =>
            setNewProduct({ ...newProduct, startPrice: e.target.value })
          }
        />
        <button>Add Product</button>
      </form>

      <h2>Your Products</h2>
      <div className="product-list">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p>Start Price: €{p.startPrice}</p>

            <p>
              Status:{" "}
              {p.isApproved ? (
                <span style={{ color: "green" }}>✅ Goedgekeurd</span>
              ) : (
                <span style={{ color: "orange" }}>⏳ In afwachting</span>
              )}
            </p>

            <button className="delete-btn" onClick={() => deleteProduct(p.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
