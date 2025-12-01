import React from 'react';
import './Home.css'; // Je kunt eventueel aparte Contact.css maken

function Contact() {
  return (
    <div>
      <nav className="navbar">
        <h2>🌿 VeilingKlok</h2>
        <ul>
          <li><a href="/">Home</a></li>
          
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>

      <div className="home-container">
        <h1>Contacteer ons</h1>
        <p>Heb je vragen over de veiling? Neem gerust contact met ons op!</p>
        <p>Email: info@veilingklok.nl</p>
        <p>Telefoon: 06-12345678</p>
      </div>
    </div>
  );
}

export default Contact;
