import React from "react";

const cards = [
  {
    text: "Eu não acreditava que fosse possível mudar tanto em tão pouco tempo. Hoje me sinto leve e segura de mim.",
    name: "M. (32)",
  },
  {
    text: "Rompi um ciclo de anos. A comunicação do casal mudou e minha autoestima voltou a florescer.",
    name: "A. (28)",
  },
  {
    text: "As sessões são objetivas e profundas. Foi o empurrão que eu precisava para virar a chave.",
    name: "C. (35)",
  },
  {
    text: "Fui acolhida e saí com um plano claro. Recomendo demais!",
    name: "J. (41)",
  },
];

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="section" aria-labelledby="depo-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Transformações</p>
          <h2 id="depo-title" className="h2">
            Transformações reais em vidas reais
          </h2>
          <p className="muted">
            Alguns relatos anônimos — substitua pelos seus.
          </p>
        </div>
        <div className="grid four-col">
          {cards.map((c, i) => (
            <figure key={i} className="quote-card">
              <div className="quote-mark" aria-hidden>
                “”
              </div>
              <blockquote className="quote-text">{c.text}</blockquote>
              <figcaption className="quote-author">{c.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
