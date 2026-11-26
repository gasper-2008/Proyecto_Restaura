import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import banner3 from "../assets/banner3.jpg";
import { fetchMenu } from "../services/menu.service";
import type { MenuItem } from "../types/Menu";

const CATEGORIAS = [
  { label: "Todos", sub: "frescos y deliciosos" },
  { label: "Pizza", sub: "frescas y deliciosas" },
  { label: "Sopa", sub: "frescas y reconfortantes" },
  { label: "Kebab", sub: "frescos y sabrosos" },
  { label: "Corte", sub: "jugosos y a la parrilla" },
];

const MAPEADO_CATEGORIAS: Record<string, string> = {
  Pizza: "pizza",
  Sopa: "soup",
  Kebab: "kabab",
  Corte: "steak",
};

export const Menu = () => {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>("Todos");

  const {
    data: menuItems = [],
    isPending,
    isError,
    error,
    refetch,
  } = useQuery<MenuItem[], Error>({
    queryKey: ["menu"],
    queryFn: ({ signal }) => fetchMenu(signal),
  });

  const itemsFiltrados =
    categoriaSeleccionada === "Todos"
      ? menuItems
      : menuItems.filter((item) => {
          const filtro =
            MAPEADO_CATEGORIAS[categoriaSeleccionada] ||
            categoriaSeleccionada.toLowerCase();
          return item.categoria.toLowerCase() === filtro;
        });

  if (isError) {
    return (
      <div className="text-center py-10 text-red-500 font-sans">
        <p>Error al cargar el menú: {error.message}</p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white cursor-pointer"
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <section className="relative w-full py-16 font-serif">
      <div className="absolute inset-0 z-0">
        <img
          src={banner3}
          alt="Fondo del Menú"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-brightness-75" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight drop-shadow-md">
            Menú Ofrecido
          </h2>
          <p className="text-gray-300 font-sans text-xs md:text-sm tracking-wider font-light uppercase">
            Algunos de los platillos más populares y en tendencia
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center shadow-2xl">
          {CATEGORIAS.map((cat) => {
            const isActive = categoriaSeleccionada === cat.label;
            return (
              <button
                key={cat.label}
                type="button"
                onClick={() => setCategoriaSeleccionada(cat.label)}
                className={`flex-1 min-w-30 sm:min-w-35 py-4 px-2 transition-all duration-300 text-center flex flex-col items-center cursor-pointer ${
                  isActive
                    ? "bg-white text-black border-t-2 border-[#5b9b42]"
                    : "bg-[#1a1a1a]/90 hover:bg-[#252525] text-white border-r border-gray-800"
                }`}
              >
                <span
                  className={`font-bold text-sm md:text-base ${
                    isActive ? "text-[#5b9b42]" : "text-white"
                  }`}
                >
                  {cat.label}
                </span>
                <span
                  className={`font-sans text-[10px] capitalize ${
                    isActive ? "text-gray-500" : "text-gray-400"
                  }`}
                >
                  {cat.sub}
                </span>
              </button>
            );
          })}
        </div>

        {isPending ? (
          <div className="bg-white text-center py-20 text-gray-600 font-sans shadow-2xl">
            Cargando platillos...
          </div>
        ) : (
          <div className="bg-white p-8 md:p-14 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
              {itemsFiltrados.map(({ id, nombre, descripcion, precio, imagen_url }) => (
                <div key={id} className="flex items-center gap-5 group">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden shrink-0 border border-gray-100 shadow-sm">
                    <img
                      src={imagen_url}
                      alt={nombre}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-bold text-[#222222] mb-1">
                      {nombre}
                    </h3>

                    <p className="text-gray-400 font-sans text-xs line-clamp-2 mb-2 leading-relaxed font-light">
                      {descripcion}
                    </p>

                    <div className="flex items-center justify-end border-b border-dashed border-gray-200 pb-1">
                      <span className="text-[#5b9b42] font-bold text-base md:text-lg font-sans">
                        $ {precio}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {itemsFiltrados.length === 0 && (
              <p className="text-center text-gray-500 py-10 font-sans">
                No hay platillos disponibles en esta categoría.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};