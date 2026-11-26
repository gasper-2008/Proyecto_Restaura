import { useEffect, useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { especialesService } from "../services/especiales.service";
import type { CategoriaEspecial, EspecialDetalle } from "../types/Especial";
import banner2 from "../assets/banner2.jpg";

export const Especiales = () => {
  const [categorias, setCategorias] = useState<CategoriaEspecial[]>([]);
  const [especiales, setEspeciales] = useState<EspecialDetalle[]>([]);
  const [categoriaActiva, setCategoriaActiva] = useState<number | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cargarCategorias = async () => {
      try {
        const lista = await especialesService.obtenerCategorias();
        setCategorias(lista);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Error al cargar categorías"
        );
      }
    };

    cargarCategorias();
  }, []);

  useEffect(() => {
    const cargarEspeciales = async () => {
      try {
        setCargando(true);
        const lista = await especialesService.obtenerEspeciales(categoriaActiva);
        setEspeciales(lista);
        setError(null);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Error al cargar especiales"
        );
      } finally {
        setCargando(false);
      }
    };

    cargarEspeciales();
  }, [categoriaActiva]);

  const resolverImagen = (ruta: string) => {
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
            <p className="text-center text-red-600 font-sans py-12">
              {error}
            </p>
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