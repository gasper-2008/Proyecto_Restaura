import { PageHeader } from "../components/PageHeader";
import aboutIcon1 from "../assets/about-icon.png";
import aboutIcon2 from "../assets/about-icon2.png";
import aboutIcon3 from "../assets/about-icon3.png";
import aboutIcon4 from "../assets/about-icon4.png";
import aboutIcon5 from "../assets/about-icon5.png";
import aboutIcon6 from "../assets/about-icon6.png";

interface ServicioCard {
  id: number;
  icon: string;
  titulo: string;
  descripcion: string;
}

const SERVICIOS_LISTA: ServicioCard[] = [
  {
    id: 1,
    icon: aboutIcon1,
    titulo: "COMIDA DELICIOSA",
    descripcion: "Preparaciones frescas con ingredientes seleccionados y sazón casera.",
  },
  {
    id: 2,
    icon: aboutIcon2,
    titulo: "SERVICIO PROFESIONAL",
    descripcion: "Atención cercana, rápida y cuidada en cada visita a nuestro salón.",
  },
  {
    id: 3,
    icon: aboutIcon3,
    titulo: "MENÚ EXCELENTE",
    descripcion: "Variedad de platos equilibrados para distintos gustos y horarios.",
  },
  {
    id: 4,
    icon: aboutIcon2,
    titulo: "COMIDA DELICIOSA",
    descripcion: "Recetas elaboradas al momento con insumos frescos de temporada.",
  },
  {
    id: 5,
    icon: aboutIcon4,
    titulo: "SERVICIO PROFESIONAL",
    descripcion: "Equipo dedicado a brindarte una experiencia cómoda y memorable.",
  },
  {
    id: 6,
    icon: aboutIcon6,
    titulo: "MENÚ EXCELENTE",
    descripcion: "Opciones especiales, acompañamientos y bebidas bien frías.",
  },
  {
    id: 7,
    icon: aboutIcon5,
    titulo: "SERVICIO PROFESIONAL",
    descripcion: "Cuidado en cada detalle desde que llegas hasta el último bocado.",
  },
  {
    id: 8,
    icon: aboutIcon3,
    titulo: "MENÚ EXCELENTE",
    descripcion: "Sabores auténticos que combinan tradición y presentación cuidada.",
  },
  {
    id: 9,
    icon: aboutIcon2,
    titulo: "COMIDA DELICIOSA",
    descripcion: "Porciones generosas y preparaciones hechas con dedicación diaria.",
  },
];

export const Servicios = () => {
  return (
    <>
      <PageHeader titulo="Servicios" subtitulo="SERVICIOS" />

      <section className="w-full py-20 md:py-24 bg-[#efefef] font-['Playfair_Display']">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICIOS_LISTA.map((servicio) => (
              <div
                key={servicio.id}
                className="group bg-white px-7 py-10 text-center flex flex-col items-center justify-center shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-20 h-20 mb-5 flex items-center justify-center">
                  <img
                    src={servicio.icon}
                    alt={servicio.titulo}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <h2 className="text-base md:text-lg font-bold uppercase tracking-wider text-[#222222] group-hover:text-[#b98c37] transition-colors mb-3">
                  {servicio.titulo}
                </h2>

                <p className="text-xs md:text-sm text-[#888888] font-sans leading-relaxed max-w-64">
                  {servicio.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};