import { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";
import banner2 from "../../assets/reservation-bg.jpg";
import bgBanner from "../../assets/chef2.jpg";

export const TestimoniosNosotros = () => {
  const testimonios = [
    {
      id: 1,
      cita: "Este es uno de los mejores restaurantes que he visitado",
      mensaje:
        "Cada plato llega recién preparado con sabores equilibrados, ingredientes frescos y una atención impecable. El ambiente invita a quedarse y compartir en familia o con amigos.",
      autor: "Jonathon Doe",
      avatar: bgBanner,
      estrellas: 5,
    },
    {
      id: 2,
      cita: "Sazón auténtica y presentación que enamora a primera vista",
      mensaje:
        "La combinación de recetas clásicas con un toque moderno hace que cada visita sea distinta. Los postres y las bebidas refrescantes completan una experiencia de principio a fin.",
      autor: "Camila Mendoza",
      avatar: banner2,
      estrellas: 5,
    },
    {
      id: 3,
      cita: "Calidad constante y un trato cercano en cada visita",
      mensaje:
        "Siempre que volvemos mantenemos la misma excelente experiencia: tiempos cuidados, porciones generosas y detalles que marcan la diferencia en una salida especial.",
      autor: "Diego Paredes",
      avatar: bgBanner,
      estrellas: 5,
    },
  ];

  const [indice, setIndice] = useState(0);
  const [direccion, setDireccion] = useState<"next" | "prev">("next");
  const [transicionKey, setTransicionKey] = useState(0);

  const anterior = () => {
    setDireccion("prev");
    setTransicionKey((k) => k + 1);
    setIndice((prev) => (prev === 0 ? testimonios.length - 1 : prev - 1));
  };

  const siguiente = () => {
    setDireccion("next");
    setTransicionKey((k) => k + 1);
    setIndice((prev) => (prev === testimonios.length - 1 ? 0 : prev + 1));
  };

  const irA = (idx: number) => {
    if (idx === indice) return;
    setDireccion(idx > indice ? "next" : "prev");
    setTransicionKey((k) => k + 1);
    setIndice(idx);
  };

  const actual = testimonios[indice];

  return (
    <section
      className="relative w-full py-24 md:py-28 bg-cover bg-center bg-no-repeat font-['Playfair_Display'] overflow-hidden"
      style={{ backgroundImage: `url(${banner2})` }}
    >
      <style>{`
        @keyframes slideFromRight {
          from {
            opacity: 0;
            transform: translateX(65px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideFromLeft {
          from {
            opacity: 0;
            transform: translateX(-65px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .slide-next {
          animation: slideFromRight 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .slide-prev {
          animation: slideFromLeft 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      <div className="absolute inset-0 bg-white/88" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-[#222222] mb-3 tracking-tight">
          Lo que dicen nuestros clientes
        </h2>
        <p className="text-base md:text-lg text-[#888888] font-serif mb-12">
          Experiencias reales de quienes disfrutan nuestra mesa cada día.
        </p>

        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={anterior}
            aria-label="Testimonio anterior"
            className="hidden sm:flex absolute left-0 md:-left-4 w-11 h-11 items-center justify-center text-gray-400 hover:text-[#b98c37] transition-colors cursor-pointer z-20"
          >
            <FaChevronLeft className="text-xl" />
          </button>

          <div className="w-full max-w-3xl mx-auto overflow-hidden px-4 md:px-10">
            <div
              key={transicionKey}
              className={`relative ${direccion === "next" ? "slide-next" : "slide-prev"}`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-8 left-1/2 -translate-x-1/2 text-[120px] font-serif text-[#222222]/8 leading-none"
              >
                “
              </span>

              <p className="relative z-10 text-xl md:text-2xl font-semibold text-[#b98c37] mb-4">
                {actual.cita}
              </p>

              <p className="relative z-10 text-base md:text-lg text-[#777777] font-sans leading-relaxed mb-8">
                {actual.mensaje}
              </p>

              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-md mb-3">
                  <img
                    src={actual.avatar}
                    alt={actual.autor}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <h3 className="text-lg md:text-xl font-bold text-[#222222] mb-2">
                  {actual.autor}
                </h3>

                <div className="flex items-center justify-center gap-1.5 text-[#f5a623] text-base mb-6">
                  {Array.from({ length: actual.estrellas }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2.5">
              {testimonios.map((item, idx) => {
                const activo = idx === indice;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => irA(idx)}
                    aria-label={`Ir al testimonio ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activo
                        ? "w-6 bg-[#b98c37]"
                        : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={siguiente}
            aria-label="Siguiente testimonio"
            className="hidden sm:flex absolute right-0 md:-right-4 w-11 h-11 items-center justify-center text-gray-400 hover:text-[#b98c37] transition-colors cursor-pointer z-20"
          >
            <FaChevronRight className="text-xl" />
          </button>
        </div>
      </div>
    </section>
  );
};