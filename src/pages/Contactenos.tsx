import { useState, type ChangeEvent, type FormEvent } from "react";
import { PageHeader } from "../components/PageHeader";

interface FormularioContacto {
  nombre: string;
  correo: string;
  telefono: string;
  asunto: string;
  mensaje: string;
}

const ESTADO_INICIAL: FormularioContacto = {
  nombre: "",
  correo: "",
  telefono: "",
  asunto: "",
  mensaje: "",
};

export const Contactenos = () => {
  const [form, setForm] = useState<FormularioContacto>(ESTADO_INICIAL);
  const [enviado, setEnviado] = useState(false);

  const manejarCambio = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const manejarEnvio = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEnviado(true);
    setForm(ESTADO_INICIAL);
  };

  return (
    <>
      <PageHeader titulo="Contáctenos" subtitulo="CONTÁCTENOS" />

      <section className="w-full py-20 md:py-24 bg-[#f5f5f5] font-['Playfair_Display']">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-2">
              Escríbenos y Reserva tu Mesa
            </h2>
            <p className="text-[#777777] font-sans text-xs md:text-sm">
              Estamos listos para atender tus consultas, pedidos especiales y eventos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 shadow-xs border border-gray-100 flex flex-col justify-between gap-6 font-sans">
              <div>
                <h3 className="text-xl font-bold text-[#222222] font-['Playfair_Display'] mb-6">
                  Información de Contacto
                </h3>

                <div className="space-y-5 text-sm text-[#555555]">
                  <div>
                    <p className="font-semibold text-[#222222] uppercase text-xs tracking-wider mb-1">
                      Ubicación
                    </p>
                    <p>Av. Larco 450, Miraflores, Lima</p>
                  </div>

                  <div>
                    <p className="font-semibold text-[#222222] uppercase text-xs tracking-wider mb-1">
                      Teléfono
                    </p>
                    <p>+51 987 654 321</p>
                  </div>

                  <div>
                    <p className="font-semibold text-[#222222] uppercase text-xs tracking-wider mb-1">
                      Correo Electrónico
                    </p>
                    <p>contacto@restaura.pe</p>
                  </div>

                  <div>
                    <p className="font-semibold text-[#222222] uppercase text-xs tracking-wider mb-1">
                      Horario de Atención
                    </p>
                    <p>Mar - Dom: 12:00 PM - 10:30 PM</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 text-xs text-[#91a042] font-semibold uppercase tracking-wider">
                Restaura · Alta Cocina
              </div>
            </div>

            <div className="lg:col-span-2 bg-white p-8 md:p-10 shadow-xs border border-gray-100 font-sans">
              {enviado && (
                <div className="mb-6 p-4 bg-[#91a042]/15 border border-[#91a042] text-[#222222] text-sm">
                  Tu mensaje ha sido enviado correctamente. Nos pondremos en contacto contigo pronto.
                </div>
              )}

              <form onSubmit={manejarEnvio} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="nombre"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#222222] mb-2"
                    >
                      Nombre Completo
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      required
                      value={form.nombre}
                      onChange={manejarCambio}
                      placeholder="Tu nombre"
                      className="w-full px-4 py-3 text-sm bg-[#fafafa] border border-gray-200 text-[#222222] focus:outline-none focus:border-[#b98c37]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="correo"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#222222] mb-2"
                    >
                      Correo Electrónico
                    </label>
                    <input
                      id="correo"
                      name="correo"
                      type="email"
                      required
                      value={form.correo}
                      onChange={manejarCambio}
                      placeholder="correo@ejemplo.com"
                      className="w-full px-4 py-3 text-sm bg-[#fafafa] border border-gray-200 text-[#222222] focus:outline-none focus:border-[#b98c37]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="telefono"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#222222] mb-2"
                    >
                      Teléfono
                    </label>
                    <input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      value={form.telefono}
                      onChange={manejarCambio}
                      placeholder="+51 900 000 000"
                      className="w-full px-4 py-3 text-sm bg-[#fafafa] border border-gray-200 text-[#222222] focus:outline-none focus:border-[#b98c37]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="asunto"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#222222] mb-2"
                    >
                      Asunto
                    </label>
                    <input
                      id="asunto"
                      name="asunto"
                      type="text"
                      required
                      value={form.asunto}
                      onChange={manejarCambio}
                      placeholder="Reserva, evento o consulta"
                      className="w-full px-4 py-3 text-sm bg-[#fafafa] border border-gray-200 text-[#222222] focus:outline-none focus:border-[#b98c37]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="mensaje"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#222222] mb-2"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={5}
                    required
                    value={form.mensaje}
                    onChange={manejarCambio}
                    placeholder="Escribe aquí los detalles de tu consulta..."
                    className="w-full px-4 py-3 text-sm bg-[#fafafa] border border-gray-200 text-[#222222] focus:outline-none focus:border-[#b98c37] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-8 py-3.5 bg-[#222222] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#b98c37] transition-colors cursor-pointer"
                >
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};