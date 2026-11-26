import bgReservation from "../assets/bgreservacion.jpg";

export const Reservation = () => {
    return (
        <section
            id="lgx-reservation"
            className="relative w-full py-28 bg-cover bg-center font-serif"
            style={{ backgroundImage: `url(${bgReservation})` }}
        >

            <div className="relative z-10 max-w-350 mx-auto px-4 flex flex-col items-center">

                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-5xl font-bold text-[#222222] font-serif mb-1">
                        Reserva una Mesa
                    </h2>
                    <p className="text-[#888888] font-sans text-xs md:text-sm tracking-wider">
                        Asegura tu lugar y disfruta de una experiencia inolvidable
                    </p>
                </div>

                <div className="w-full min-h-130 max-w-250 bg-[#2a2c30] p-8 md:p-16 shadow-2xl">

                    <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-8 text-sm md:text-lg uppercase tracking-widest text-white font-sans mb-12 text-center">
                        <p>
                            LUNES - VIERNES: <span className="text-[#91a042] font-semibold">08AM - 12PM</span>
                        </p>
                        <span className="hidden sm:inline text-gray-600">|</span>
                        <p>
                            SÁBADO - DOMINGO: <span className="text-[#91a042] font-semibold">10AM - 11PM</span>
                        </p>
                    </div>

                    <form onSubmit={(e) => e.preventDefault()} className="space-y-6 font-sans">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <input
                                type="text"
                                placeholder="Ingresa tu nombre"
                                className="w-full px-5 py-4 bg-white text-gray-700 text-xs md:text-sm focus:outline-none placeholder:text-gray-400"
                            />

                            
                            <input
                                type="email"
                                placeholder="Correo electrónico"
                                className="w-full px-5 py-4 bg-white text-gray-700 text-xs md:text-sm focus:outline-none placeholder:text-gray-400"
                            />


                            <input
                                type="tel"
                                placeholder="Número de teléfono"
                                className="w-full px-5 py-4 bg-white text-gray-700 text-xs md:text-sm focus:outline-none placeholder:text-gray-400"
                            />

                            <select className="w-full px-5 py-4 bg-white text-gray-400 text-xs md:text-sm focus:outline-none cursor-pointer">
                                <option value="">Número de personas</option>
                                <option value="1">1 Persona</option>
                                <option value="2">2 Personas</option>
                                <option value="3">3 Personas</option>
                                <option value="4">4+ Personas</option>
                            </select>

                            <input
                                type="date"
                                className="w-full px-5 py-4 bg-white text-gray-400 text-xs md:text-sm focus:outline-none cursor-pointer"
                            />

                            <select className="w-full px-5 py-4 bg-white text-gray-400 text-xs md:text-sm focus:outline-none cursor-pointer">
                                <option value="">Hora</option>
                                {[
                                    { value: "08:00", label: "08:00 AM" },
                                    { value: "12:00", label: "12:00 PM" },
                                    { value: "18:00", label: "06:00 PM" },
                                    { value: "20:00", label: "08:00 PM" }
                                ].map((time) => (
                                    <option key={time.value} value={time.value}>
                                        {time.label}
                                    </option>
                                ))}
                            </select>

                        </div>

                        <div className="pt-4 flex justify-center">
                            <button
                                type="submit"
                                className="px-18 py-5 border border-[#91a042] text-[#91a042] text-xs font-bold tracking-widest uppercase hover:bg-[#91a042] hover:text-white transition-all duration-300 bg-transparent cursor-pointer"
                            >
                                RESERVAR AHORA
                            </button>
                        </div>

                    </form>

                </div>

            </div>
        </section>
    );
};