import React from "react";

export default function CTAOnline() {
  return (
    <section
      className="section section-gradient"
      aria-labelledby="ctaonline-title"
    >
      <div className="container grid two-col">
        <div>
          <h2 id="ctaonline-title" className="h2">
            Terapia online: acolhimento real, onde você estiver
          </h2>
          <p className="lead">
            Viva sua jornada de autoconhecimento com liberdade, conforto e
            segurança — sem abrir mão da profundidade.
          </p>
          <div className="actions">
            <a
              href="https://wa.me/5599999999999"
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              Agendar terapia online
            </a>
          </div>
        </div>
        <div className="ratio radius shadow">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop"
            alt="Sessão de terapia online em notebook"
          />
        </div>
      </div>
    </section>
  );
}
