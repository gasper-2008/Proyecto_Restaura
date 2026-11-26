import { Link } from "react-router";
import { MapPin, Phone, Mail } from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaVimeoV,
  FaBehance,
  FaDribbble,
  FaGithub,
} from "react-icons/fa";
import logo from "../assets/logo.png";

export const MainFooter = () => {
  return (
    <footer className="relative bg-[#ebebeb] text-[#555555] pt-24 pb-16 font-serif overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-sm">
        <div className="space-y-6">
          <div className="mb-6">
            <Link to="/" className="inline-block">
              <img
                src={logo}
                alt="Restaura Logo"
                className="h-20 w-auto object-contain"
              />
            </Link>
          </div>

          <div className="space-y-4 font-sans text-sm text-[#666666] leading-relaxed">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#91a042] shrink-0 mt-1" />
              <span>
                Av. Larco 450, Miraflores
                <br />
                Lima, Perú
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#91a042] shrink-0" />
              <span>+51 987 654 321</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#91a042] shrink-0" />
              <span>contacto@restaura.pe</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-[#91a042] font-semibold text-base uppercase mb-8 tracking-wider font-serif">
            HORARIO DE ATENCIÓN
          </h3>
          <ul className="space-y-4 font-serif text-sm list-none p-0 m-0">
            <li>
              <p className="text-[#555] font-light m-0">Lunes - Viernes</p>
              <p className="text-[#91a042] font-normal m-0">08:00 AM - 12:00 AM</p>
            </li>
            <li>
              <p className="text-[#555] font-light m-0">Sábado - Domingo</p>
              <p className="text-[#91a042] font-normal m-0">10:00 AM - 11:00 PM</p>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[#91a042] font-semibold text-base uppercase mb-8 tracking-wider font-serif">
            NUESTRA CARTA
          </h3>
          <ul className="space-y-3 font-serif text-sm text-[#555555] list-none p-0 m-0">
            <li><Link to="/especiales" className="hover:text-[#91a042] transition-colors">Platillos Especiales</Link></li>
            <li><Link to="/especiales" className="hover:text-[#91a042] transition-colors">Entradas y Fondos</Link></li>
            <li><Link to="/servicios" className="hover:text-[#91a042] transition-colors">Nuestros Servicios</Link></li>
            <li><Link to="/nosotros" className="hover:text-[#91a042] transition-colors">Sobre Nosotros</Link></li>
            <li><Link to="/chefs" className="hover:text-[#91a042] transition-colors">Nuestros Chefs</Link></li>
            <li><Link to="/contactenos" className="hover:text-[#91a042] transition-colors">Reservaciones</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[#91a042] font-semibold text-base uppercase mb-8 tracking-wider font-serif">
            BOLETÍN
          </h3>
          <p className="text-sm text-[#555555] font-sans leading-relaxed mb-6">
            No te pierdas nuestras novedades y ofertas especiales.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <input
              type="email"
              placeholder="Ej: correo@ejemplo.com"
              className="w-full px-4 py-3 text-sm bg-white text-gray-700 border border-none focus:outline-none placeholder:text-gray-400 font-sans shadow-xs"
            />
            <button
              type="submit"
              className="w-full py-3 px-6 border border-[#91a042] text-[#91a042] text-xs font-semibold tracking-widest uppercase hover:bg-[#91a042] hover:text-white transition-all duration-300 font-sans bg-transparent cursor-pointer"
            >
              SUSCRIBIRSE
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-gray-300/70 flex flex-col sm:flex-row justify-between items-center gap-6 text-sm font-serif text-[#666666]">
        <p className="italic m-0">
          © 2026 Restaura. Todos los derechos reservados.
        </p>

        <div className="flex items-center gap-3 text-black text-base">
          <a href="#" className="hover:text-[#91a042] transition-colors text-xl" aria-label="Facebook"><FaFacebookF /></a>
          <a href="#" className="hover:text-[#91a042] transition-colors text-xl" aria-label="Twitter"><FaTwitter /></a>
          <a href="#" className="hover:text-[#91a042] transition-colors text-xl" aria-label="Instagram"><FaInstagram /></a>
          <a href="#" className="hover:text-[#91a042] transition-colors text-xl" aria-label="Vimeo"><FaVimeoV /></a>
          <a href="#" className="hover:text-[#91a042] transition-colors text-xl" aria-label="Behance"><FaBehance /></a>
          <a href="#" className="hover:text-[#91a042] transition-colors text-xl" aria-label="Dribbble"><FaDribbble /></a>
          <a href="#" className="hover:text-[#91a042] transition-colors text-xl" aria-label="Github"><FaGithub /></a>
        </div>
      </div>
    </footer>
  );
};