import { Link } from "react-router";
import logo from "../assets/navlogo.png";
import { FaSearch, FaShoppingCart } from "react-icons/fa";

interface MainNavProps {
  alwaysVisible?: boolean;
}

export const MainNav = ({ alwaysVisible = false }: MainNavProps) => {
  return (
    <>
      {!alwaysVisible && (
        <style>{`
          @keyframes showStickyNav {
            from {
              transform: translateY(-100%);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }

          .sticky-header-scroll {
            animation: showStickyNav linear both;
            animation-timeline: scroll(root);
            animation-range: 120px 200px;
          }
        `}</style>
      )}

      <header
        className={`w-full z-50 bg-[#2a2a2b] shadow-2xl border-b border-white/10 font-['Playfair_Display'] ${
          alwaysVisible
            ? "sticky top-0"
            : "fixed top-0 left-0 bg-[#2a2a2b]/95 sticky-header-scroll"
        }`}
      >
        <div className="max-w-290 mx-auto px-4">
          <nav className="flex items-center justify-between h-20 relative">
            <div className="shrink-0 self-start bg-white px-4 py-2.5 shadow-md flex items-center justify-center z-20">
              <Link to="/" className="block">
                <img
                  src={logo}
                  alt="Logo Restaura"
                  className="w-auto h-20 object-contain"
                />
              </Link>
            </div>

            <div className="flex items-center space-x-6 text-sm uppercase tracking-wider font-bold text-white">
              <Link to="/" className="hover:text-[#5b9b42] transition-colors">
                Inicio
              </Link>
              <Link to="/nosotros" className="hover:text-[#5b9b42] transition-colors">
                Nosotros
              </Link>
              <Link to="/servicios" className="hover:text-[#5b9b42] transition-colors">
                Servicios
              </Link>
              <Link to="/chefs" className="hover:text-[#5b9b42] transition-colors">
                Chefs
              </Link>
              <Link to="/especiales" className="hover:text-[#5b9b42] transition-colors">
                Especiales
              </Link>
              <Link to="/contactenos" className="hover:text-[#5b9b42] transition-colors">
                Contáctenos
              </Link>

              <div className="flex items-center space-x-4 pl-2">
                <Link
                  to="/especiales"
                  className="hover:text-[#5b9b42] transition-colors text-white"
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
                  <span className="absolute -top-2 -right-2 bg-white text-black font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center border border-gray-200">
                    2
                  </span>
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
};