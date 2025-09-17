import React from "react";

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container text-center">
        <div className="footer-brand">[Seu Nome] – Terapeuta</div>
        <div className="footer-copy">
          © {new Date().getFullYear()} Todos os direitos reservados.
        </div>
        <a href="#home" className="footer-top">
          Voltar ao topo
        </a>
      </div>
    </footer>
  );
}
