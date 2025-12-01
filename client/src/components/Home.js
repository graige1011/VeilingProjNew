import React, { useState, useEffect } from 'react';
import './Home.css';
import { Link } from 'react-router-dom';
import Footer from './Footer';

function Home() {

  const [plants, setPlants] = useState([]);
  const [timers, setTimers] = useState([]);

  // 1) LOAD DATA FROM API
  useEffect(() => {
    async function loadPlants() {
      try {
        const response = await fetch("http://localhost:5049/api/Product"); // ✅ FIXED URL
        const data = await response.json();
        setPlants(data);

        // Create a timer per plant (example: 60 sec each)
        setTimers(data.map(() => 60));
      } catch (error) {
        console.error("API fout:", error);
      }
    }

    loadPlants();
  }, []);

  // 2) COUNTDOWN TIMER
  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(prevTimers =>
        prevTimers.map(t => (t > 0 ? t - 1 : 0))
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      

      <div className="home-container">
        <h1 className="home-title">Welkom bij de Plantenveiling</h1>

        <div className="plant-list">
          {plants.length === 0 ? (
            <p style={{ color: "white" }}>Geen producten gevonden...</p>
          ) : (
            plants.map((plant, index) => (
              <div className="plant-card" key={plant.id || index}>
                
                <div className="plant-name">{plant.name}</div>
                <div className="plant-description">{plant.description}</div>
                
                <div className="countdown">
                  Tijd over: {timers[index]} seconden
                </div>

                <button className="bid-button">Bied nu</button>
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
