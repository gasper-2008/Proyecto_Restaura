import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import {
  useCategoriasEspeciales,
  useEspeciales,
} from "../hooks/useEspeciales";
import banner2 from "../assets/banner2.jpg";

export const Especiales = () => {
  const [categoriaActiva, setCategoriaActiva] = useState<number | null>(null);

  const { categorias } = useCategoriasEspeciales();
  const { especiales, cargando, error, refetch } =
    useEspeciales(categoriaActiva);

  const resolverImagen = (ruta: string | undefined) => {
    if (!ruta) return banner2;
    if (ruta.startsWith("http://") || ruta.startsWith("https://")) return ruta;
    return ruta.startsWith("/") ? ruta : `/${ruta}`;
  };

  const obtenerValorPrecio = (precio: number | string) => {
    const num = Number(precio);
    if (Number.isNaN(num)) return String(precio);
    return Number.isInteger(num) ? String(num) : num.toFixed(2);
  };

  return (
    <>
      <PageHeader titulo="Especiales" subtitulo="ESPECIALES" />

      <section className="w-full py-20 md:py-24 bg-[#f5f5f5] font-['Playfair_Display']">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12 font-sans">
            <button
              type="button"
              onClick={() => setCategoriaActiva(null)}
              className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                categoriaActiva === null
                  ? "bg-[#222222] text-white"
                  : "bg-white text-[#444444] hover:bg-[#b98c37] hover:text-white"
              }`}
            >
              Todos
            </button>

            {categorias.map((cat) => {
              const activa = categoriaActiva === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoriaActiva(cat.id)}
                  className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    activa
                      ? "bg-[#222222] text-white"
                      : "bg-white text-[#444444] hover:bg-[#b98c37] hover:text-white"
                  }`}
                >
                  {cat.nombre}
                </button>
              );
            })}
          </div>

          {cargando && (
            <p className="text-center text-[#777777] font-sans py-12">
              Cargando especiales...
            </p>
          )}

          {error && (
            <div className="text-center font-sans py-12">
              <p className="text-red-600 mb-3">{error}</p>
              <button
                type="button"
                onClick={() => refetch()}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#222222] text-white hover:bg-[#b98c37] transition-colors cursor-pointer"
              >
                Reintentar
              </button>
            </div>
          )}

          {!cargando && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
              {especiales.map((item) => (
                <article key={item.id} className="group flex flex-col">
                  <div className="relative w-full h-64 overflow-hidden bg-white shadow-xs">
                    <img
                      src={resolverImagen(item.imagen)}
                      alt={item.nombre}
                      onError={(e) => {
                        e.currentTarget.src = banner2;
                      }}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute top-4 right-4 w-22 h-22 md:w-24 md:h-24 rounded-full bg-[#222222]/95 flex items-center justify-center gap-1 font-bold text-lg md:text-xl shadow-md">
                      <span className="text-white">S/</span>
                      <span className="text-[#e5b94c] text-2xl md:text-[1.65rem] leading-none">
                        {obtenerValorPrecio(item.precio)}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-4 text-center text-base md:text-lg font-bold text-[#222222] group-hover:text-[#b98c37] transition-colors">
                    {item.nombre}
                  </h3>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};