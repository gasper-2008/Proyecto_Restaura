import banner2 from "../assets/banner2.jpg";

export const Nosotros = () => {
  return (
    <section 
      className="relative w-full py-24 bg-cover bg-center bg-no-repeat font-['Playfair_Display']"
      style={{ backgroundImage: `url(${banner2})` }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Open+Sans:wght@400;600&display=swap"
        rel="stylesheet"
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-xl text-center md:text-center">
          
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-6 tracking-tight">
            Historia del Restaurante
          </h2>

          <div className="relative mb-6">
            <p className="italic text-base md:text-lg leading-relaxed font-semibold text-gray-800">
              <span className="text-2xl font-serif mr-1 text-[#b98c37]">“</span>
              Cada plato cuenta una historia de pasión, tradición e ingredientes cuidadosamente seleccionados para brindar una experiencia gastronómica inolvidable.
              <span className="text-2xl font-serif ml-1 text-[#b98c37]">”</span>
            </p>
          </div>

          <p className="text-gray-600 text-sm md:text-base leading-relaxed font-sans mb-8">
            Desde nuestros inicios, nos hemos dedicado a perfeccionar el arte culinario combinando recetas tradicionales con técnicas modernas. Nuestro compromiso con la excelencia y la calidez en el servicio transforma cada visita en una celebración de sabores únicos diseñados para deleitar todos los sentidos.
          </p>

          <a
            href="#about"
            className="inline-block bg-white/80 border border-gray-300 text-black px-7 py-2.5 text-xs font-bold tracking-widest uppercase hover:bg-[#b98c37] hover:text-white hover:border-[#b98c37] transition-all duration-300 shadow-sm"
          >
            CONOCE MÁS
          </a>

        </div>
      </div>
    </section>
  )
}