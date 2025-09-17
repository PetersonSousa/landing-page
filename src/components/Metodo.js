import React from "react";

const sessoes = [
  {
    n: 1,
    t: "Raízes do relacionamento",
    d: "Análise profunda e mapeamento das origens emocionais.",
  },
  { n: 2, t: "Influência materna", d: "Como impacta autoestima e vínculos." },
  { n: 3, t: "Papel do pai", d: "Preferências e padrões amorosos." },
  { n: 4, t: "Questões familiares ocultas", d: "O que não é dito mas pesa." },
  {
    n: 5,
    t: "Roteiro diário de autoestima",
    d: "Estratégias práticas para manter o novo estado.",
  },
  {
    n: 6,
    t: "Vozes internas",
    d: "Maturidade emocional para lidar com desafios.",
  },
  {
    n: 7,
    t: "Feminilidade na prática",
    d: "12 pilares com atitudes concretas.",
  },
  {
    n: 8,
    t: "Dinâmica do casal",
    d: "Ajustes para estimular parceria saudável.",
  },
  {
    n: 9,
    t: "Leis dos relacionamentos",
    d: "Comunicação transformadora do casal.",
  },
  {
    n: 10,
    t: "Fechamento e ancoragem",
    d: "Insights, próximos passos e meditação final.",
  },
];

export default function Metodo() {
  return (
    <section
      id="metodo"
      className="section section-soft"
      aria-labelledby="metodo-title"
    >
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Método</p>
          <h2 id="metodo-title" className="h2">
            O passo a passo para sair da dor e entrar em movimento
          </h2>
        </div>
        <div className="grid five-col">
          {sessoes.map((s) => (
            <article key={s.n} className="step-card">
              <div className="step-index">Sessão {s.n}</div>
              <h3 className="step-title">{s.t}</h3>
              <p className="step-text">{s.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
