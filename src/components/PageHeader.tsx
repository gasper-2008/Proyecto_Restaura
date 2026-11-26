import { Link } from "react-router";
import { FaHome } from "react-icons/fa";
import bgBanner from "../assets/banner61.jpg";

interface PageHeaderProps {
  titulo: string;
  subtitulo: string;
  imagenFondo?: string;
}

export const PageHeader = ({
  titulo,
  subtitulo,
  imagenFondo = bgBanner,
}: PageHeaderProps) => {
  return (
    <section
      className="relative w-full h-64 md:h-72 bg-cover bg-position-[center_20%] flex items-center font-['Playfair_Display'] overflow-hidden"
      style={{ backgroundImage: `url(${imagenFondo})` }}
    >
      <div className="absolute inset-0 bg-black/15" />

      <div className="relative z-10 max-w-290 w-full mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-3 drop-shadow">
          {titulo}
        </h1>

        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest"
        >
          <Link
            to="/"
            className="flex items-center gap-1.5 text-[#b98c37] hover:text-white transition-colors"
          >
            <FaHome className="text-sm" />
            <span>INICIO</span>
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-[#b98c37]">{subtitulo}</span>
        </nav>
      </div>
    </section>
  );
};