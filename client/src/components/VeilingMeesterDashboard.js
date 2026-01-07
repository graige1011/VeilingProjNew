import React, { useEffect, useState } from "react";
import axios from "axios";
import './VeilingMeesterDashboard.css';

export default function VeilingMeesterDashboard() {
  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function load() {
      const headers = { Authorization: `Bearer ${token}` };

      const p = await axios.get("http://localhost:5049/api/Product/pending", { headers });
      setPending(p.data);

      const a = await axios.get("http://localhost:5049/api/Product/approved", { headers });
      setApproved(a.data);
    }

    load();
  }, [token]);

  async function approve(id) {
    await axios.put(`http://localhost:5049/api/Product/approve/${id}`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const item = pending.find(x => x.id === id);
    setPending(prev => prev.filter(x => x.id !== id));
    setApproved(prev => [...prev, item]);
  }

  async function unapprove(id) {
    await axios.put(`http://localhost:5049/api/Product/unapprove/${id}`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });

    setApproved(prev => prev.filter(x => x.id !== id));
  }

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title"> VeilingMeester Dashboard</h1>

      <h2 className="section-title">⏳ Wachtende Producten</h2>
      {pending.length === 0 ? (
        <p>Geen wachtende producten</p>
      ) : (
        pending.map((p) => (
          <div key={p.id} className="product-card">
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <div className="product-actions">
              <button onClick={() => approve(p.id)}>✅ Goedkeuren</button>
            </div>
          </div>
        ))
      )}

      <h2 className="section-title">✅ Goedgekeurde Producten (Op Homepagina)</h2>
      {approved.length === 0 ? (
        <p>Geen producten op de homepage</p>
      ) : (
        approved.map((p) => (
          <div key={p.id} className="product-card">
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <div className="product-actions">
              <button className="remove" onClick={() => unapprove(p.id)}>❌ Verwijder van Homepage</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
