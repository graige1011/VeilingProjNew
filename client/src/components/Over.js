import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

function Over() {
  return (
    <div>
      <nav className="navbar">
        <h2>🌿 VeilingKlok</h2>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/over">Over ons</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      <div className="home-container">
        <h1>Over VeilingKlok</h1>
        <p>
          Bij VeilingKlok geloven we in het verbinden van plantenliefhebbers met unieke en verse kamerplanten via een moderne veilingervaring.
        </p>
        <p>
          Wat begon als een klein initiatief is uitgegroeid tot een levendig platform waar je kunt bieden op prachtige planten vanuit je eigen huis.
        </p>
        <p>
          We streven ernaar om planten toegankelijk, betaalbaar en leuk te maken voor iedereen 🌱
        </p>
      </div>
    </div>
  );
}

export default Over;
