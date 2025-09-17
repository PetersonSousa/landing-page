import React from "react";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container">
        <a href="#home" className="brand">
          <span className="brand-accent">Terapia</span> & Autoestima
        </a>
        <nav className="nav" aria-label="Principal">
          <a href="#para-quem" className="nav-link">
            Para quem é
          </a>
          <a href="#metodo" className="nav-link">
            Método
          </a>
          <a href="#depoimentos" className="nav-link">
            Transformações
          </a>
          <a href="#sobre" className="nav-link">
            Sobre
          </a>
        </nav>
        <a href="#contato" className="btn btn-primary btn-mobile">
          Agendar online
        </a>
      </div>
    </header>
  );
}
