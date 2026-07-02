import { useState, useEffect } from "react";

import hero1 from "../assets/hero1.png";
import hero2 from "../assets/hero2.png";
import hero3 from "../assets/hero3.png";

const slides = [
  {
    title: "Automatize seu fluxo",
    text: "Integração com n8n e automação completa",
    image: hero1
  },
  {
    title: "Ganhe tempo",
    text: "Menos trabalho manual, mais resultado",
    image: hero2
  },
  {
    title: "Escale sua ideia",
    text: "Crie sistemas sem backend complexo",
    image: hero3
  }
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);

  // autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [index]);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative w-full h-full overflow-hidden rounded-xl">

      {/* IMAGENS */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          {/*  IMAGEM  */}
          <img
            src={s.image}
            alt={s.title}
            className="w-full h-full object-cover"
          />

          {/* overlay */}
          <div className="absolute inset-0 bg-black/50" />

          {/* texto */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-2xl ml-20 text-white">
              <h1 className="text-5xl font-bold mb-4">
                {s.title}
              </h1>
              <p className="text-lg opacity-90">
                {s.text}
              </p>
            </div>
          </div>
        </div>
      ))}

      {/* BOTÃO ESQUERDA */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-5 -translate-y-1/2 bg-black/40 text-white w-12 h-12 flex items-center justify-center rounded-full hover:bg-black transition"
      >
        ‹
      </button>

      {/* BOTÃO DIREITA */}
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-5 -translate-y-1/2 bg-black/40 text-white w-12 h-12 flex items-center justify-center rounded-full hover:bg-black transition"
      >
        ›
      </button>

      {/*  INDICADORES (bolinhas) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition ${
              i === index
                ? "bg-white scale-80"
                : "bg-gray-400 hover:bg-white"
            }`}
          />
        ))}
      </div>

    </div>
  );
}