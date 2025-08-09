import React from 'react';
import '../styles/DondeEstamos.css';

export default function DondeEstamos() {
  return (
    <section id="donde-estamos">
      <h2>Dónde Estamos</h2>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12..."
        width="600"
        height="450"
        allowFullScreen=""
        loading="lazy"
        title="Ubicación"
      ></iframe>
    </section>
  );
}