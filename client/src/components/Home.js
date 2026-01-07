import React, { useState, useEffect } from 'react';
import './Home.css';
import Footer from './Footer';

function Home() {
  const [plants, setPlants] = useState([]);
  const [timers, setTimers] = useState([]);
  const [prices, setPrices] = useState([]);
  const [claimed, setClaimed] = useState([]);

  useEffect(() => {
    async function loadPlants() {
      try {
        const res = await fetch("http://localhost:5049/api/Product");
        const data = await res.json();
        setPlants(data);
        setTimers(data.map(() => 60));
        setPrices(data.map(p => p.startPrice));
        setClaimed(data.map(() => false));
      } catch (error) {
        console.error("API fout:", error);
      }
    }

    loadPlants();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(prev => prev.map(t => (t > 0 ? t - 1 : 0)));

      setPrices((prevPrices) =>
        prevPrices.map((price, index) => {
          if (timers[index] > 0 && !claimed[index]) {
            const secondsElapsed = 60 - timers[index];
            const priceDrop = Math.floor(secondsElapsed / 5);
            return Math.max(plants[index]?.startPrice - priceDrop, 1);
          }
          return price;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [timers, claimed, plants]);

  const handleBid = (index) => {
    if (!claimed[index]) {
      const updatedClaims = [...claimed];
      updatedClaims[index] = true;
      setClaimed(updatedClaims);

      alert(`🎉 Je hebt "${plants[index].name}" gekocht voor €${prices[index]}`);
    }
  };

  return (
    <div className="home-container">
      <div className="home-overlay">
        <h1 className="home-title">🌿 Welkom bij de Plantenveiling</h1>
        <p className="home-subtitle">Bied mee op unieke planten – elke seconde telt!</p>

        <div className="plant-list">
          {plants.length === 0 ? (
            <p className="no-products">Geen producten beschikbaar...</p>
          ) : (
            plants.map((plant, index) => (
              <div className="plant-card" key={plant.id}>
                <h3 className="plant-name">{plant.name}</h3>
                <p className="plant-description">{plant.description}</p>
                <p className="countdown">⏳ Tijd over: {timers[index]} sec</p>
                <p className="current-price"> Huidige prijs: €{prices[index]}</p>
                <button
                  className="bid-button"
                  onClick={() => handleBid(index)}
                  disabled={claimed[index] || timers[index] === 0}
                >
                  {claimed[index] ? "Verkocht" : "Bied nu"}
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Home;
