import { useState } from "react";

import tech from "../assets/tecnologia.png";
import finance from "../assets/finanças.png";
import ai from "../assets/ai.png";

const themes = [
  {
    title: "Tecnologia",
    description: "Atualizações sobre o mundo tech",
    details:
      "Receba notícias sobre programação, inovação, IA e tendências do mercado.",
    image: tech
  },
  {
    title: "Finanças",
    description: "Mercado e investimentos",
    details:
      "Fique por dentro de economia, investimentos, criptomoedas e negócios.",
    image: finance
  },
  {
    title: "Inteligência Artificial",
    description: "Automação e futuro",
    details:
      "Explore o mundo da IA, machine learning e automações inteligentes.",
    image: ai
  }
];

export default function ThreeColumns() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <>
      {/* CARDS */}
      <div className="w-full">
        <div className="grid grid-cols-3 gap-8">
          {themes.map((item, i) => (
            <div key={i} className="text-center group">

              <div className="w-32 h-32 mx-auto mb-6 overflow-hidden rounded-full">
                <img
                  src={item.image}
                  className="w-full h-full object-cover group-hover:scale-110 transition"
                />
              </div>

              <h3 className="text-xl font-semibold mb-2">
                {item.title}
              </h3>

              <p className="text-gray-600 mb-4">
                {item.description}
              </p>

              <button
                onClick={() => setSelected(i)}
                className="border px-4 py-2 rounded hover:bg-black hover:text-white transition"
              >
                View details »
              </button>
            </div>
          ))}

        </div>
      </div>

      {/*  MODAL MELHORADO */}
      {selected !== null && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          
          {/* CONTAINER */}
          <div
            className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full transform transition-all scale-100 animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >

            {/* IMAGEM */}
            <div className="h-56 overflow-hidden">
              <img
                src={themes[selected].image}
                className="w-full h-full object-cover"
              />
            </div>

            {/* CONTEÚDO */}
            <div className="p-8">

              {/* título */}
              <h2 className="text-2xl font-bold mb-2">
                {themes[selected].title}
              </h2>

              <p className="text-gray-500 mb-4">
                {themes[selected].description}
              </p>

              {/* texto detalhado */}
              <p className="text-gray-700 mb-6">
                {themes[selected].details}
              </p>
            
            </div>

            {/* BOTÃO FECHAR */}
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 bg-white/80 backdrop-blur rounded-full w-10 h-10 flex items-center justify-center shadow hover:bg-white"
            >
              ✕
            </button>

          </div>
        </div>
      )}
    </>
  );
}
