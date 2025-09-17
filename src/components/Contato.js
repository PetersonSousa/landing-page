import React from "react";

export default function Contato() {
  return (
    <section
      id="contato"
      className="section section-soft"
      aria-labelledby="contato-title"
    >
      <div className="container text-center">
        <h3 id="contato-title" className="h2">
          Pronta(o) para começar?
        </h3>
        <p className="body">
          Clique abaixo para abrir o WhatsApp. Me conte brevemente sua situação
          e já alinhamos o melhor horário para você.
        </p>
        <div className="actions center">
          <a
            href="https://wa.me/5599999999999"
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp btn-lg"
          >
            Falar com a terapeuta
          </a>
        </div>
      </div>
    </section>
  );
}
