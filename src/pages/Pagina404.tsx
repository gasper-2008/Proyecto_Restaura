import { Link, useNavigate } from "react-router";

export const Pagina404 = () => {
  const navigate = useNavigate();

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#0b0c10] px-6 py-20 text-white font-serif">
      <div className="max-w-xl text-center space-y-6">
        <p className="text-7xl md:text-8xl font-extrabold text-[#b98c37]">404</p>
        <h1 className="text-3xl md:text-4xl font-bold">
          Esta página tomó <span className="text-[#91a042]">otra ruta.</span>
        </h1>
        <p className="text-sm md:text-base text-gray-300 font-sans">
          No encontramos la sección o ruta solicitada. Puedes volver al inicio o regresar a la pantalla anterior.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4 font-sans">
          <Link
            to="/"
            className="bg-[#b98c37] text-black font-semibold px-6 py-3 text-xs uppercase tracking-widest hover:opacity-90 transition"
          >
            Volver al inicio
          </Link>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="border border-white/30 text-white font-semibold px-6 py-3 text-xs uppercase tracking-widest hover:bg-white/10 transition cursor-pointer"
          >
            Volver atrás
          </button>
        </div>
      </div>
    </section>
  );
};