
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ForWho from "./components/ForWho";
import Metodo from "./components/Metodo";
import Depoimentos from "./components/Depoimentos";
import CTAOnline from "./components/CTAOnline";
import MarqueeSobre from "./components/MarqueeSobre";
import Sobre from "./components/Sobre";
import Contato from "./components/Contato";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <main className="site">
      <Navbar />
      <Hero />
      <ForWho />
      <Metodo />
      <Depoimentos />
      <CTAOnline />
      <MarqueeSobre />
      <Sobre />
      <Contato />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
