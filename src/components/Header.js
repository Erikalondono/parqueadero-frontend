import React from 'react';
import '../styles/Header.css';

export default function Header() {
  return (
    <header>
      <h1>Superparqueadero</h1>
      <nav>
        <a href="#inicio">Inicio</a>
        <a href="#conocenos">Conócenos</a>
        <a href="#donde-estamos">Dónde Estamos</a>
        <a href="#como-acceder">Cómo Acceder</a>
        <a href="#canales-atencion">Canales de Atención</a>
      </nav>
    </header>
  );
}
