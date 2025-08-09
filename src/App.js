import React from 'react';
import Header from './components/Header';
import Inicio from './components/Inicio';
import Conocenos from './components/Conocenos';
import DondeEstamos from './components/DondeEstamos';
import ComoAcceder from './components/ComoAcceder';
import CanalesAtencion from './components/CanalesAtencion';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <Inicio />
      <Conocenos />
      <DondeEstamos />
      <ComoAcceder />
      <CanalesAtencion />
      <Footer />
    </>
  );
}

export default App;
