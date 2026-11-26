import slideImg1 from "../assets/offer-slide1.jpg";
import slideImg2 from "../assets/offer-slide2.jpg";
import slideImg3 from "../assets/offer-slide3.jpg";

export const Offertas = () => {
  const slides = [
    {
      id: 1,
      title: "Zona Subway",
      subtitle: "50% DE DESCUENTO EN",
      image: slideImg1,
      features: [
        "Oferta Compra Uno y Llévate Otro",
        "Oferta Exclusiva 2x1 en Selección",
        "Oferta Válida Solo por 2 Días"
      ],
      link: "#"
    },
    {
      id: 2,
      title: "Zona Pizza",
      subtitle: "COMBO ESPECIAL",
      image: slideImg2,
      features: [
        "Ingredientes Frescos Todos los Días",
        "Envío Gratis en tu Primera Compra",
        "Descuento Exclusivo en Pedidos Online"
      ],
      link: "#"
    },
    {
      id: 3,
      title: "Zona Burger",
      subtitle: "COMPRA 1 Y LLEVA 1 GRATIS",
      image: slideImg3,
      features: [
        "Elaborado por Chefs Expertos",
        "Válido para Pedidos los Fines de Semana",
        "Incluye Bebida a Elección"
      ],
      link: "#"
    }
  ];

  return (
    <section className="relative w-full bg-[#ffffff] font-serif overflow-hidden">
      <style>{`
        @keyframes carouselAuto {
          0%, 30% { opacity: 1; z-index: 10; pointer-events: auto; }
          33.33%, 96.66% { opacity: 0; z-index: 0; pointer-events: none; }
          100% { opacity: 1; z-index: 10; pointer-events: auto; }
        }
        @keyframes dotActive1 {
          0%, 30%, 100% { background-color: #91a042; transform: scale(1.25); }
          33.33%, 96.66% { background-color: #d1d5db; transform: scale(1); }
        }
        @keyframes dotActive2 {
          33.33%, 63.33% { background-color: #91a042; transform: scale(1.25); }
          0%, 30%, 66.66%, 100% { background-color: #d1d5db; transform: scale(1); }
        }
        @keyframes dotActive3 {
          66.66%, 96.66% { background-color: #91a042; transform: scale(1.25); }
          0%, 63.33%, 100% { background-color: #d1d5db; transform: scale(1); }
        }
        .slide-1 { animation: carouselAuto 15s infinite 0s; }
        .slide-2 { animation: carouselAuto 15s infinite 5s; }
        .slide-3 { animation: carouselAuto 15s infinite 10s; }
        .dot-1 { animation: dotActive1 15s infinite 0s; }
        .dot-2 { animation: dotActive2 15s infinite 0s; }
        .dot-3 { animation: dotActive3 15s infinite 0s; }
      `}</style>

      <div className="max-w-450 mx-auto pl-60 pb-5 relative min-h-145">
        <div className="relative w-full h-145">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`slide-${index + 1} absolute inset-0 transition-opacity duration-1000 ease-in-out flex flex-col md:flex-row items-start justify-start`}
            >
              <div className="group w-full md:w-[48%] h-140 overflow-hidden shadow-sm shrink-0 transition-transform duration-700 ease-out origin-left hover:scale-x-105">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-115"
                />
              </div>

              <div className="w-full md:w-[80%] bg-white p-10 md:p-16 md:ml-[-12%] z-20 flex flex-col justify-center items-start h-100">
                <h2 className="text-3xl md:text-5xl font-bold text-[#222222] font-serif mb-1">
                  {slide.title}
                </h2>
                <p className="text-[#91a042] font-sans text-xs md:text-sm tracking-widest uppercase mb-6 font-semibold">
                  {slide.subtitle}
                </p>

                <ul className="space-y-2.5 mb-8 text-[#666666] font-serif text-xs md:text-sm">
                  {slide.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <span className="text-[#91a042] text-xs font-bold">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={slide.link}
                  className="border border-[#dcdcdc] px-7 py-3 text-[11px] font-bold tracking-widest uppercase text-[#333] hover:bg-[#91a042] hover:text-white hover:border-[#91a042] transition-all duration-300 font-sans"
                >
                  MÁS INFORMACIÓN
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-2.5 mt-8 relative z-30">
          <span className="dot-1 w-2.5 h-2.5 rounded-full transition-all duration-300"></span>
          <span className="dot-2 w-2.5 h-2.5 rounded-full transition-all duration-300"></span>
          <span className="dot-3 w-2.5 h-2.5 rounded-full transition-all duration-300"></span>
        </div>
      </div>
    </section>
  );
};