import React from 'react';
import '../styles/Inicio.css';

export default function Inicio() {
  return (
    <section id="inicio">
      <h2>Bienvenido a Superparqueadero</h2>
      <form>
        <input type="text" placeholder="Cédula" />
        <button type="submit">Ingresar</button>
      </form>
      <button>Registrarse</button>
    </section>
  );
}
