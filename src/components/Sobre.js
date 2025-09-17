import React from "react";

export default function Sobre() {
  return (
    <section id="sobre" className="section" aria-labelledby="sobre-title">
      <div className="container grid two-col">
        <div className="ratio radius shadow">
          <img
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1600&auto=format&fit=crop"
            alt="Retrato da terapeuta sorrindo em ambiente claro"
          />
        </div>
        <div>
          <h3 id="sobre-title" className="h3">
            Prazer, sou [Seu Nome].
          </h3>
          <p className="body">
            Especialista em relacionamentos e autoestima. Meu propósito é guiar
            mulheres (e casais) a saírem da confusão emocional e a reencontrarem
            sua identidade — com acolhimento, método claro e resultados
            práticos.
          </p>
          <p className="body">
            Aqui você será ouvida de verdade. Vamos traçar juntas(os) um plano
            objetivo para reconectar você com sua essência e construir relações
            mais leves e seguras.
          </p>
          <div className="actions">
            <a href="#contato" className="btn btn-outline">
              Falar com a terapeuta
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
