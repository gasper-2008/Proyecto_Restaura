import { Link } from "react-router";
import logo from "../assets/navlogo.png";
import { FaSearch, FaShoppingCart } from "react-icons/fa";

export const MainHeader = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-30 bg-transparent font-['Playfair_Display']">
      <div id="lgx-header" className="w-full">
        <div className="max-w-290 mx-auto px-4">
          <nav className="flex items-center justify-between h-28 relative">
            <div className="shrink-0 z-10">
              <div className="bg-white px-7 py-7 shadow-md flex items-center justify-center mt-14">
                <Link to="/" className="block">
                  <img
                    src={logo}
                    alt="Logo Restaura"
                    className="w-auto h-30 object-contain"
                  />
                </Link>
              </div>
            </div>

            <div className="flex items-center space-x-6 text-sm uppercase tracking-wider font-bold text-white">
              <Link to="/" className="text-[#b98c37] hover:text-[#b98c37] transition-colors">
                Inicio
              </Link>
              <Link to="/nosotros" className="hover:text-[#b98c37] transition-colors">
                Nosotros
              </Link>
              <Link to="/servicios" className="hover:text-[#b98c37] transition-colors">
                Servicios
              </Link>
              <Link to="/chefs" className="hover:text-[#b98c37] transition-colors">
                Chefs
              </Link>
              <Link to="/especiales" className="hover:text-[#b98c37] transition-colors">
                Especiales
              </Link>
              <Link to="/contactenos" className="hover:text-[#b98c37] transition-colors">
                Contáctenos
              </Link>

              <div className="flex items-center space-x-4 pl-4">
                <Link
                  to="/especiales"
                  className="hover:text-[#b98c37] transition-colors text-white"
                  aria-label="Buscar"
                >
                  <FaSearch className="text-lg" />
                </Link>
                <Link
                  to="/contactenos"
                  className="relative flex items-center text-[#5b9b42] hover:opacity-80"
                  aria-label="Reservas"
                >
                  <FaShoppingCart className="text-2xl" />
                  <span className="absolute -top-1 -right-2 bg-white text-black font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center border border-gray-200">
                    2
                  </span>
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};