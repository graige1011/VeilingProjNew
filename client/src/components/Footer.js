import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} VeilingKlok – Alle rechten voorbehouden.</p>
    </footer>
  );
}

export default Footer;
