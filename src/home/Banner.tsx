import slide1 from "../assets/banner1.jpg";

export const Banner = () => {
  return (
    <div className="relative w-full min-h-screen bg-[#0b0c10] text-white flex items-center overflow-hidden select-none">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');
        
        .font-serif-heading {
          font-family: 'Playfair Display', Georgia, serif;
        }
        .font-sans-body {
          font-family: 'Lato', sans-serif;
        }
      `}</style>

      <div className="absolute inset-0 z-0">
        <img 
          src={slide1}
          alt="Hamburguesa Gourmet con Pan Negro" 
          className="w-full h-full object-cover object-right md:object-center"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/25 via-black/10 to-black/5 md:to-transparent" />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
        <div className="max-w-2xl space-y-6">
          
          <div className="space-y-1">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif-heading font-bold text-[#b98c37] tracking-tight leading-none drop-shadow-md">
              Comidas Deliciosas
            </h1>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif-heading font-bold text-white tracking-tight leading-tight drop-shadow-md">
              Especialidad de la Casa
            </h2>
          </div>

          <p className="text-gray-300 text-sm sm:text-base md:text-lg font-sans-body max-w-xl leading-relaxed font-light tracking-wide opacity-90">
            Descubre una experiencia gastronómica única preparada con los insumos más frescos y el toque distintivo de nuestra cocina.
          </p>

          <div className="pt-4">
            <a
              href="#reservation"
              className="inline-block border border-[#b98c37] text-[#b98c37] hover:bg-[#b98c37] hover:text-white px-8 sm:px-10 py-3.5 transition-all duration-300 font-sans-body text-xs sm:text-sm tracking-[0.2em] font-semibold uppercase cursor-pointer shadow-lg hover:shadow-[#b98c37]/30"
            >
              RESERVACIÓN
            </a>
          </div>

        </div>
      </div>
    </div>
  )
}