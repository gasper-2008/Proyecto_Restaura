export const BlogNews = () => {
  const slides = [
    {
      group: 1,
      items: [
        {
          id: 1,
          month: "DIC",
          day: "14",
          title: "Guía para principiantes sobre composición en fotografía gastronómica",
          text: "Sin embargo, el impacto completo e impactante del informe sobre la entrada permanente del mundo en una nueva era de declive global nunca se explicó realmente. El informe no solo...",
          link: "#"
        },
        {
          id: 2,
          month: "OCT",
          day: "02",
          title: "Por qué nuestra comida es el tema electoral más importante que no está sobre la mesa",
          text: "Sin embargo, el impacto completo e impactante del informe sobre la entrada permanente del mundo en una nueva era de declive global nunca se explicó realmente. El informe no solo...",
          link: "#"
        }
      ]
    },
    {
      group: 2,
      items: [
        {
          id: 3,
          month: "SEP",
          day: "18",
          title: "10 ingredientes secretos que elevarán tu cocina de todos los días",
          text: "Sin embargo, el impacto completo e impactante del informe sobre la entrada permanente del mundo en una nueva era de declive global nunca se explicó realmente. El informe no solo...",
          link: "#"
        },
        {
          id: 4,
          month: "AGO",
          day: "25",
          title: "El arte del emplatado: cómo los mejores chefs presentan platillos de alta cocina",
          text: "Sin embargo, el impacto completo e impactante del informe sobre la entrada permanente del mundo en una nueva era de declive global nunca se explicó realmente. El informe no solo...",
          link: "#"
        }
      ]
    },
    {
      group: 3,
      items: [
        {
          id: 5,
          month: "JUL",
          day: "11",
          title: "Explorando granjas orgánicas: de dónde provienen nuestros ingredientes frescos",
          text: "Sin embargo, el impacto completo e impactante del informe sobre la entrada permanente del mundo en una nueva era de declive global nunca se explicó realmente. El informe no solo...",
          link: "#"
        },
        {
          id: 6,
          month: "JUN",
          day: "05",
          title: "Gastronomía sostenible: reduciendo el desperdicio de alimentos en cocinas profesionales",
          text: "Sin embargo, el impacto completo e impactante del informe sobre la entrada permanente del mundo en una nueva era de declive global nunca se explicó realmente. El informe no solo...",
          link: "#"
        }
      ]
    }
  ];

  return (
    <section className="w-full py-20 bg-[#f5f5f5] font-serif overflow-hidden">
      <div className="max-w-312.5 mx-auto px-4 relative">

        <input
          type="radio"
          name="blog-slide"
          id="blog-slide-1"
          className="hidden"
          defaultChecked
        />
        <input
          type="radio"
          name="blog-slide"
          id="blog-slide-2"
          className="hidden"
        />
        <input
          type="radio"
          name="blog-slide"
          id="blog-slide-3"
          className="hidden"
        />

        <div className="blog-carousel-wrapper w-full overflow-hidden">
          <div className="blog-track flex transition-transform duration-700 ease-in-out">
            
            {slides.map((slide) => (
              <div
                key={slide.group}
                className="w-full shrink-0 grid grid-cols-1 md:grid-cols-2 gap-12 px-2"
              >
                {slide.items.map((item) => (
                  <div key={item.id} className="flex items-start gap-6">
                    
                    <div className="text-right shrink-0">
                      <span className="block text-[#a0a0a0] font-sans text-xs tracking-widest uppercase font-medium">
                        {item.month}
                      </span>
                      <span className="block text-[#91a042] text-4xl md:text-5xl font-bold font-serif leading-none mt-1">
                        {item.day}
                      </span>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-[#222222] font-serif leading-tight mb-3 hover:text-[#91a042] transition-colors cursor-pointer">
                        {item.title}
                      </h3>
                      <p className="text-[#777777] font-sans text-xs md:text-sm leading-relaxed mb-6 max-w-112.5">
                        {item.text}
                      </p>
                      
                      <a
                        href={item.link}
                        className="inline-block px-6 py-2.5 border border-gray-300 text-[#222222] font-sans text-[11px] font-bold tracking-widest uppercase hover:bg-[#91a042] hover:text-white hover:border-[#91a042] transition-all duration-300"
                      >
                        LEER MÁS
                      </a>
                    </div>

                  </div>
                ))}
              </div>
            ))}

          </div>
        </div>

        <div className="blog-dots flex justify-center items-center gap-2 mt-12">
          <label
            htmlFor="blog-slide-1"
            className="w-2.5 h-2.5 rounded-full bg-gray-300 hover:bg-[#91a042] cursor-pointer transition-all duration-300"
          ></label>
          <label
            htmlFor="blog-slide-2"
            className="w-2.5 h-2.5 rounded-full bg-gray-300 hover:bg-[#91a042] cursor-pointer transition-all duration-300"
          ></label>
          <label
            htmlFor="blog-slide-3"
            className="w-2.5 h-2.5 rounded-full bg-gray-300 hover:bg-[#91a042] cursor-pointer transition-all duration-300"
          ></label>
        </div>

      </div>
    </section>
  );
};