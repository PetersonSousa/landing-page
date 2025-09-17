import React from "react";

export default function Hero() {
  return (
    <section id="home" className="section hero" aria-labelledby="hero-title">
      <div className="container grid two-col">
        <div className="hero-copy">
          <h1 id="hero-title" className="h1">
            Terapeuta especialista em{" "}
            <span className="text-pink">relacionamentos</span> e{" "}
            <span className="text-pink">autoestima</span>
          </h1>
          <p className="lead">
            Atendimento 100% online, com acolhimento real e plano claro para sua
            transformação. Toque no botão abaixo para conversar agora mesmo.
          </p>
          <div className="actions">
            <a
              href="https://wa.me/5599999999999"
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              Falar no WhatsApp
            </a>
            <a href="#para-quem" className="btn btn-outline">
              Ver se é pra mim
            </a>
          </div>
        </div>
        <div className="hero-media">
          <div className="ratio ratio-4x3 radius shadow">
            <img
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop"
              alt="Consultório acolhedor com sofá e plantas"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
