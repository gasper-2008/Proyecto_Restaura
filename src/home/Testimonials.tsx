import { FaStar, FaQuoteLeft } from "react-icons/fa";
import bgTestimonials from "../assets/bgreservacion.jpg";
import clientAvatar from "../assets/chef1.jpg";

export const Testimonials = () => {
  const testimonialsGroup1 = [
    {
      id: 1,
      quote: "Es el mejor restaurante de la ciudad",
      text: "Una experiencia culinaria inigualable. La combinación de sabores frescos y la atención al detalle en cada plato superaron totalmente nuestras expectativas. ¡Volveremos muy pronto!",
      author: "JONATHAN DOE",
      avatar: clientAvatar,
      rating: 5,
    },
    {
      id: 2,
      quote: "Comida exquisita y excelente ambiente",
      text: "El ambiente es super acogedor y la presentación de los platillos es impecable. Se nota la dedicación y pasión del equipo de cocina en cada detalle.",
      author: "CARLOS MENDOZA",
      avatar: clientAvatar,
      rating: 5,
    },
    {
      id: 3,
      quote: "Servicio de primera clase",
      text: "Desde nuestra llegada hasta el postre, la atención fue excepcional. La carta ofrece opciones variadas y cada ingrediente se siente sumamente fresco.",
      author: "MARÍA GONZÁLEZ",
      avatar: clientAvatar,
      rating: 5,
    },
  ];

  const testimonialsGroup2 = [
    {
      id: 4,
      quote: "Simplemente una delicia",
      text: "Disfrutamos de una cena familiar increíble. La calidad de la comida es superior y el menú ofrece alternativas deliciosas para todos los gustos.",
      author: "ROBERTO SILVA",
      avatar: clientAvatar,
      rating: 5,
    },
    {
      id: 5,
      quote: "Nuestra opción favorita siempre",
      text: "Llevamos viniendo meses y la consistencia en el sabor y en el buen trato es asombrosa. Un lugar totalmente recomendado para cualquier ocasión.",
      author: "LUCÍA TORRES",
      avatar: clientAvatar,
      rating: 5,
    },
    {
      id: 6,
      quote: "Insuperable relación calidad-precio",
      text: "Platos abundantes, presentación cuidada y un sazón auténtico. Es sin duda una parada obligatoria para los amantes de la buena gastronomía.",
      author: "FERNANDO ROJAS",
      avatar: clientAvatar,
      rating: 5,
    },
  ];

  return (
    <section
      className="relative w-full py-28 bg-cover bg-center font-serif overflow-hidden"
      style={{ backgroundImage: `url(${bgTestimonials})` }}
    >
      <div className="absolute inset-0 bg-white/85"></div>

      <div className="relative z-10 max-w-325 mx-auto px-4">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#222222] font-serif mb-1">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <p className="text-[#a0a0a0] font-sans text-xs tracking-wider uppercase">
            Opiniones y experiencias reales de quienes nos visitan
          </p>
        </div>

        <input
          type="radio"
          name="testimonial-slide"
          id="slide-1"
          className="hidden"
          defaultChecked
        />
        <input
          type="radio"
          name="testimonial-slide"
          id="slide-2"
          className="hidden"
        />

        <div className="carousel-wrapper w-full overflow-hidden">
          <div className="testimonial-track transition-transform duration-700 ease-in-out">
            
            <div className="w-full shrink-0 grid grid-cols-1 md:grid-cols-3 gap-8 px-2">
              {testimonialsGroup1.map((item) => (
                <div
                  key={item.id}
                  className="group bg-white/90 backdrop-blur-sm px-6 py-10 shadow-sm border border-gray-100/60 flex flex-col items-center text-center transition-all duration-500 hover:bg-[#91a042] hover:shadow-lg cursor-pointer"
                >
                  <div className="text-[#91a042]/20 group-hover:text-white/40 mb-3 transition-colors">
                    <FaQuoteLeft className="w-8 h-8" />
                  </div>

                  <h3 className="text-[#91a042] group-hover:text-white font-serif italic text-sm md:text-base font-medium mb-4 transition-colors text-center">
                    "{item.quote}"
                  </h3>

                  <p className="max-w-65 mx-auto text-[#777777] group-hover:text-white/90 font-serif text-xs md:text-sm leading-relaxed mb-8 transition-colors text-center">
                    {item.text}
                  </p>

                  <div className="w-16 h-16 rounded-full overflow-hidden mb-3 border-2 border-white shadow-sm">
                    <img
                      src={item.avatar}
                      alt={item.author}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h4 className="text-[#222222] group-hover:text-white font-sans font-bold text-xs tracking-widest uppercase mb-2 transition-colors">
                    {item.author}
                  </h4>

                  <div className="flex items-center gap-1 text-[#f5a623] group-hover:text-white transition-colors">
                    {[...Array(item.rating)].map((_, i) => (
                      <FaStar key={i} className="w-3.5 h-3.5" />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="w-full shrink-0 grid grid-cols-1 md:grid-cols-3 gap-8 px-2">
              {testimonialsGroup2.map((item) => (
                <div
                  key={item.id}
                  className="group bg-white/90 backdrop-blur-sm px-6 py-10 shadow-sm border border-gray-100/60 flex flex-col items-center text-center transition-all duration-500 hover:bg-[#91a042] hover:shadow-lg cursor-pointer"
                >
                  <div className="text-[#91a042]/20 group-hover:text-white/40 mb-3 transition-colors">
                    <FaQuoteLeft className="w-8 h-8" />
                  </div>

                  <h3 className="text-[#91a042] group-hover:text-white font-serif italic text-sm md:text-base font-medium mb-4 transition-colors text-center">
                    "{item.quote}"
                  </h3>

                  <p className="max-w-65 mx-auto text-[#777777] group-hover:text-white/90 font-serif text-xs md:text-sm leading-relaxed mb-8 transition-colors text-center">
                    {item.text}
                  </p>

                  <div className="w-16 h-16 rounded-full overflow-hidden mb-3 border-2 border-white shadow-sm">
                    <img
                      src={item.avatar}
                      alt={item.author}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h4 className="text-[#222222] group-hover:text-white font-sans font-bold text-xs tracking-widest uppercase mb-2 transition-colors">
                    {item.author}
                  </h4>

                  <div className="flex items-center gap-1 text-[#f5a623] group-hover:text-white transition-colors">
                    {[...Array(item.rating)].map((_, i) => (
                      <FaStar key={i} className="w-3.5 h-3.5" />
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        <div className="dots-container flex justify-center items-center gap-2.5 mt-12">
          <label
            htmlFor="slide-1"
            className="w-3 h-3 rounded-full bg-gray-300 hover:bg-[#91a042] cursor-pointer transition-all duration-300"
          ></label>
          <label
            htmlFor="slide-2"
            className="w-3 h-3 rounded-full bg-gray-300 hover:bg-[#91a042] cursor-pointer transition-all duration-300"
          ></label>
        </div>

      </div>
    </section>
  );
};