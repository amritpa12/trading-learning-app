import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import './styles.css';
import Learn from './pages/Learn.jsx';
import Watchlist from './pages/Watchlist.jsx';
import Live from './pages/Live.jsx';

function Layout({ children }) {
  return (
    <div className="app">
      <header className="header">
        <div className="logo">📈 Trading Learning</div>
        <nav className="nav">
          <NavLink to="/" end>Learn</NavLink>
          <NavLink to="/live">Live</NavLink>
          <NavLink to="/watchlist">Watchlist</NavLink>
        </nav>
      </header>
      <main className="main">{children}</main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout><Learn /></Layout>} />
        <Route path="/live" element={<Layout><Live /></Layout>} />
        <Route path="/watchlist" element={<Layout><Watchlist /></Layout>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
