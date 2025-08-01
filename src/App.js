import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Autor from './pages/Autor';
import PublicoAlvo from './pages/PublicoAlvo';
import Colega from './pages/Colega';
import './App.css';

function NavigationButtons() {
  const navigate = useNavigate();

  return (
    <div className="buttons">
      <button onClick={() => navigate('/')}>🏠 Início</button>
      <button onClick={() => navigate('/autor')}>✍️ Autor</button>
      <button onClick={() => navigate('/publico-alvo')}>🎯 Público-Alvo</button>
      <button onClick={() => navigate('/colega')}>👥 Colega</button>
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <img src="/logo.jpg" alt="Logo Assassin's Creed" className="logo" />
      <h1>Assassin's Creed: Renascença</h1>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      Projeto React baseado no livro Assassin's Creed: Renascença © 2025
    </footer>
  );
}

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Header />
        <NavigationButtons />
        <main className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/autor" element={<Autor />} />
            <Route path="/publico-alvo" element={<PublicoAlvo />} />
            <Route path="/colega" element={<Colega />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
