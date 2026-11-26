import { useEffect, useState } from "react";
import { FaFacebookF, FaGoogle, FaLinkedinIn } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { PageHeader } from "../components/PageHeader";
import { chefsService } from "../services/chefs.service";
import type { Chef } from "../types/Chef";
import chef1 from "../assets/chef1.jpg";
import chef2 from "../assets/chef2.jpg";
import chef3 from "../assets/chef3.jpg";

const IMAGENES_RESPALDO = [chef1, chef2, chef3];

export const ChefsPage = () => {
  const [chefs, setChefs] = useState<Chef[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cargarChefs = async () => {
      try {
        setCargando(true);
        const lista = await chefsService.obtenerTodos();
        setChefs(lista);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al cargar chefs");
      } finally {
        setCargando(false);
      }
    };

    cargarChefs();
  }, []);

  const resolverImagen = (ruta: string, index: number) => {
    if (!ruta) return IMAGENES_RESPALDO[index % IMAGENES_RESPALDO.length];
    if (ruta.startsWith("http://") || ruta.startsWith("https://")) return ruta;
    return ruta.startsWith("/") ? ruta : `/${ruta}`;
  };

  return (
    <>
      <PageHeader titulo="Chefs" subtitulo="CHEFS" />

      <section className="relative w-full py-24 bg-white font-serif">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#222222] font-serif mb-2">
              Chefs Experimentados
            </h2>
            <p className="text-[#a0a0a0] font-sans text-xs tracking-wider">
              ¡Grandes maestros de la industria gastronómica!
            </p>
          </div>

          {cargando && (
            <p className="text-center text-[#777777] font-sans py-12">
              Cargando chefs...
            </p>
          )}

          {error && (
            <p className="text-center text-red-600 font-sans py-12">
              {error}
            </p>
          )}

          {!cargando && !error && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {chefs.map((chef, idx) => (
                <div
                  key={chef.id}
                  className="group relative w-full h-112.5 overflow-hidden bg-[#fbfbfb]"
                >
                  <div className="w-full h-full overflow-hidden">
                    <img
                      src={resolverImagen(chef.imagen, idx)}
                      alt={chef.nombre}
                      onError={(e) => {
                        e.currentTarget.src =
                          IMAGENES_RESPALDO[idx % IMAGENES_RESPALDO.length];
                      }}
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-115"
                    />
                  </div>

                  <div className="absolute bottom-6 left-4 right-4 bg-white/90 backdrop-blur-sm p-6 shadow-sm border border-gray-100 flex justify-between items-end z-10 transition-colors duration-300 group-hover:bg-white">
                    <div>
                      <h3 className="text-lg font-bold text-[#222222] font-serif mb-0.5">
                        {chef.nombre}
                      </h3>
                      <p className="text-[#91a042] font-sans text-[11px] font-medium tracking-wide uppercase mb-1">
                        {chef.cargo}
                      </p>
                      <p className="text-[#777777] font-sans text-xs mb-3">
                        {chef.especialidad}
                      </p>

                      <div className="flex items-center gap-3">
                        <a
                          href="#"
                          className="hover:text-[#91a042] transition-colors"
                        >
                          <span className="sr-only">Twitter</span>
                          <FaTwitter className="w-4 h-4 text-blue-300" />
                        </a>
                        <a
                          href="#"
                          className="hover:text-[#91a042] transition-colors"
                        >
                          <span className="sr-only">Facebook</span>
                          <FaFacebookF className="w-4 h-4 text-blue-700" />
                        </a>
                        <a
                          href="#"
                          className="hover:text-[#91a042] transition-colors"
                        >
                          <span className="sr-only">Google</span>
                          <FaGoogle className="w-4 h-4 text-red-600" />
                        </a>
                        <a
                          href="#"
                          className="hover:text-[#91a042] transition-colors"
                        >
                          <span className="sr-only">LinkedIn</span>
                          <FaLinkedinIn className="w-4 h-4 text-blue-400" />
                        </a>
                      </div>
                    </div>

                    <span className="text-[#91a042] font-bold text-lg">→</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};