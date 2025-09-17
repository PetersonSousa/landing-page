import React from "react";

const bullets = [
  {
    title: "Superar traumas e dores antigas",
    text: "Ressignificar vivências, liberar o peso do passado e recuperar sua força emocional.",
  },
  {
    title: "Romper ciclos tóxicos",
    text: "Identificar padrões repetidos em relações e se libertar do que te adoece emocionalmente.",
  },
  {
    title: "Resgatar autoestima e autoconfiança",
    text: "Sair da autossabotagem e enxergar (e acreditar) no seu próprio valor.",
  },
  {
    title: "Encontrar clareza para escolher melhor",
    text: "Decisões mais conscientes, alinhadas com seus desejos e limites.",
  },
];

export default function ForWho() {
  return (
    <section id="para-quem" className="section" aria-labelledby="forwho-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Para quem é?</p>
          <h2 id="forwho-title" className="h2">
            A terapia é ideal para você que quer…
          </h2>
        </div>
        <div className="grid four-col cards">
          {bullets.map((b, i) => (
            <div key={i} className="card">
              <div className="card-icon" aria-hidden>
                💗
              </div>
              <h3 className="card-title">{b.title}</h3>
              <p className="card-text">{b.text}</p>
            </div>
          ))}
        </div>
        <div className="section-cta">
          <a
            href="https://wa.me/5599999999999"
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp"
          >
            Falar com a terapeuta
          </a>
        </div>
      </div>
    </section>
  );
}
