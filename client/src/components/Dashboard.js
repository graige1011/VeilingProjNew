import React, { useEffect, useState } from "react";
import { getUserRole } from "../auth/getUserRole";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [startPrice, setStartPrice] = useState(0);

  // 🔥 Redirect if not veilingmeester
  useEffect(() => {
    const role = getUserRole();
    if (role !== "veilingmeester") {
      alert("You are not authorized!");
      navigate("/");
    }
  }, [navigate]);

  async function handleSubmit(e) {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:5049/api/Product",
        {
          name,
          description,
          startPrice: parseFloat(startPrice)
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Product added!");
      setName("");
      setDescription("");
      setStartPrice(0);
    } catch (err) {
      console.error(err);
      alert("Error adding product");
    }
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Veilingmeester Dashboard</h1>

      <form onSubmit={handleSubmit} style={{ width: "350px" }}>
        <input
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          placeholder="Start Price (€)"
          type="number"
          value={startPrice}
          onChange={(e) => setStartPrice(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <button
          type="submit"
          style={{
            padding: "10px",
            width: "100%",
            background: "#2c7a3f",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Add Product
        </button>
      </form>
    </div>
  );
}
