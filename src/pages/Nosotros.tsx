import { useEffect, useRef, useState } from "react";
import { PageHeader } from "../components/PageHeader";
import banner2 from "../assets/banner2.jpg";
import bgBanner from "../assets/banner61.jpg";
import aboutIcon1 from "../assets/about-icon.png";
import aboutIcon2 from "../assets/about-icon2.png";
import aboutIcon3 from "../assets/about-icon3.png";
import aboutIcon4 from "../assets/about-icon4.png";
import aboutIcon5 from "../assets/about-icon5.png";
import aboutIcon6 from "../assets/about-icon6.png";
import { ChefNosotros } from "./NosotrosItems/ChefsNosotros";
import { TestimoniosNosotros } from "./NosotrosItems/TestimoniosNosotros";


interface CaracteristicaNosotros {
  id: number;
  icon: string;
  titulo: string;
  descripcion: string;
}

interface EstadisticaItem {
  id: number;
  icon: string;
  objetivo: number;
  etiqueta: string;
  duracion?: number;
}

const CARACTERISTICAS: CaracteristicaNosotros[] = [
  {
    id: 1,
    icon: aboutIcon1,
    titulo: "CENA Y POSTRES",
    descripcion: "Preparaciones frescas, sabores equilibrados y postres artesanales cada día.",
  },
  {
    id: 2,
    icon: aboutIcon2,
    titulo: "ZONA DE CAFÉ",
    descripcion: "Café de especialidad, infusiones aromáticas y momentos cálidos para compartir.",
  },
  {
    id: 3,
    icon: aboutIcon3,
    titulo: "ENSALADAS Y FRESCURA",
    descripcion: "Ingredientes de temporada seleccionados con esmero para cuidar cada detalle.",
  },
  {
    id: 4,
    icon: aboutIcon4,
    titulo: "COMIDA FRESCA",
    descripcion: "Recetas elaboradas al momento con insumos de calidad y sazón auténtica.",
  },
  {
    id: 5,
    icon: aboutIcon5,
    titulo: "DESAYUNOS",
    descripcion: "Opciones abundantes y recién preparadas para empezar la mañana con energía.",
  },
  {
    id: 6,
    icon: aboutIcon6,
    titulo: "BEBIDAS FRÍAS",
    descripcion: "Refrescos, mocktails y bebidas bien frías ideales para acompañar tu mesa.",
  },
];

const ESTADISTICAS: EstadisticaItem[] = [
  { id: 1, icon: aboutIcon2, objetivo: 500, etiqueta: "Platos Servidos", duracion: 1800 },
  { id: 2, icon: aboutIcon3, objetivo: 12, etiqueta: "Años de Experiencia", duracion: 1400 },
  { id: 3, icon: aboutIcon4, objetivo: 7896, etiqueta: "Clientes Satisfechos", duracion: 2000 },
  { id: 4, icon: aboutIcon5, objetivo: 60, etiqueta: "Recetas Especiales", duracion: 1600 },
];

const ContadorAnimado = ({
  objetivo,
  iniciar,
  duracion = 1800,
}: {
  objetivo: number;
  iniciar: boolean;
  duracion?: number;
}) => {
  const [valor, setValor] = useState(0);

  useEffect(() => {
    if (!iniciar) return;

    let frameId: number;
    const inicioTiempo = performance.now();

    const actualizar = (ahora: number) => {
      const progreso = Math.min((ahora - inicioTiempo) / duracion, 1);
      const easeOut = 1 - Math.pow(1 - progreso, 3);
      setValor(Math.floor(easeOut * objetivo));

      if (progreso < 1) {
        frameId = requestAnimationFrame(actualizar);
      } else {
        setValor(objetivo);
      }
    };

    frameId = requestAnimationFrame(actualizar);
    return () => cancelAnimationFrame(frameId);
  }, [iniciar, objetivo, duracion]);

  return <span>{valor}</span>;
};

export const Nosotros = () => {
  const statsRef = useRef<HTMLElement | null>(null);
  const [animarStats, setAnimarStats] = useState(false);

  useEffect(() => {
    const elemento = statsRef.current;
    if (!elemento) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimarStats(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(elemento);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <PageHeader titulo="Nosotros" subtitulo="NOSOTROS" />

      <section
        className="relative w-full py-24 md:py-32 bg-cover bg-center bg-no-repeat font-['Playfair_Display'] overflow-hidden"
        style={{ backgroundImage: `url(${banner2})` }}
      >
        <div className="absolute inset-0 bg-linear-to-r from-white/75 via-white/35 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-xl text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-[#222222] mb-6 tracking-tight">
              Historia del Restaurante
            </h2>

            <p className="italic text-sm md:text-base text-[#444444] leading-relaxed mb-6">
              <span className="text-[#b98c37] font-serif text-lg mr-1.5">“</span>
              Cada plato cuenta una historia de pasión, tradición e ingredientes cuidadosamente seleccionados para brindar una experiencia gastronómica inolvidable.
              <span className="text-[#b98c37] font-serif text-lg ml-1.5">”</span>
            </p>

            <p className="text-xs md:text-sm text-[#555555] font-sans leading-relaxed">
              Desde nuestros inicios, nos hemos dedicado a perfeccionar el arte culinario combinando recetas tradicionales con técnicas modernas. Nuestro compromiso con la excelencia y la calidez en el servicio transforma cada visita en una celebración de sabores únicos diseñados para deleitar todos los sentidos. Cuidamos cada detalle desde la selección diaria de insumos frescos y especias aromáticas hasta la presentación final en mesa, buscando que cada bocado refleje autenticidad, equilibrio y el cariño de nuestro equipo por la buena cocina.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-20 bg-white font-['Playfair_Display']">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {CARACTERISTICAS.map((item) => (
              <div
                key={item.id}
                className="group bg-transparent hover:bg-white px-6 py-9 text-center flex flex-col items-center justify-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
              >
                <div className="w-24 h-24 mb-5 flex items-center justify-center">
                  <img
                    src={item.icon}
                    alt={item.titulo}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <h3 className="text-lg md:text-xl font-bold uppercase tracking-wider text-[#222222] group-hover:text-[#b98c37] transition-colors mb-3">
                  {item.titulo}
                </h3>

                <p className="text-sm md:text-base text-[#888888] font-sans leading-relaxed max-w-72">
                  {item.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={statsRef}
        className="relative w-full py-20 md:py-24 bg-cover bg-position-[center_15%] font-['Playfair_Display'] overflow-hidden"
        style={{ backgroundImage: `url(${bgBanner})` }}
      >
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            {ESTADISTICAS.map((stat) => (
              <div key={stat.id} className="flex flex-col items-center">
                <div className="w-12 h-12 mb-3 flex items-center justify-center">
                  <img
                    src={stat.icon}
                    alt={stat.etiqueta}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="text-3xl md:text-4xl font-bold text-white font-sans tracking-tight mb-1">
                  <ContadorAnimado
                    objetivo={stat.objetivo}
                    iniciar={animarStats}
                    duracion={stat.duracion}
                  />
                </div>

                <p className="text-xs md:text-sm text-gray-200 font-serif">
                  {stat.etiqueta}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ChefNosotros/>
      <TestimoniosNosotros/>
    </>
  );
};