import { FaFacebookF, FaGoogle, FaLinkedinIn } from "react-icons/fa";
import chef1 from "../../assets/chef1.jpg";
import chef2 from "../../assets/chef2.jpg";
import chef3 from "../../assets/chef3.jpg";
import { FaTwitter } from "react-icons/fa6";

export const ChefNosotros = () => {
    const chefs = [
        {
            id: 1,
            name: "Enathon Jackson",
            role: "Chef Principal",
            image: chef1,
            link: "#"
        },
        {
            id: 2,
            name: "Eliana De suja",
            role: "Chef de Cocina",
            image: chef2,
            link: "#"
        },
        {
            id: 3,
            name: "Devid Vaskar",
            role: "Chef General",
            image: chef3,
            link: "#"
        },
        {
            id: 4,
            name: "Giacomino Trivate",
            role: "Chef Principal",
            image: chef1,
            link: "#"
        },
        {
            id: 5,
            name: "Sheraphina Ioda",
            role: "Chef de Cocina",
            image: chef2,
            link: "#"
        },
        {
            id: 6,
            name: "Vicktor krum",
            role: "Chef General",
            image: chef3,
            link: "#"
        }
    ];

    return (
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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {chefs.map((chef) => (
                        <div
                            key={chef.id}
                            className="group relative w-full h-112.5 overflow-hidden bg-[#fbfbfb]"
                        >
                            <div className="w-full h-full overflow-hidden">
                                <img
                                    src={chef.image}
                                    alt={chef.name}
                                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-115"
                                />
                            </div>

                            <div className="absolute bottom-6 left-4 right-4 bg-white/90 backdrop-blur-sm p-6 shadow-sm border border-gray-100 flex justify-between items-end z-10 transition-colors duration-300 group-hover:bg-white">
                                <div>
                                    <h3 className="text-lg font-bold text-[#222222] font-serif mb-0.5">
                                        {chef.name}
                                    </h3>
                                    <p className="text-[#91a042] font-sans text-[11px] font-medium tracking-wide uppercase mb-4">
                                        {chef.role}
                                    </p>

                                    <div className="flex items-center gap-3">
                                        <a href="#" className="hover:text-[#91a042] transition-colors">
                                            <span className="sr-only">Twitter</span>
                                            <FaTwitter className="w-4 h-4 text-blue-300" />
                                        </a>
                                        <a href="#" className="hover:text-[#91a042] transition-colors">
                                            <span className="sr-only">Facebook</span>
                                            <FaFacebookF className="w-4 h-4 text-blue-700" />
                                        </a>
                                        <a href="#" className="hover:text-[#91a042] transition-colors">
                                            <span className="sr-only">Google</span>
                                            <FaGoogle className="w-4 h-4 text-red-600" />
                                        </a>
                                        <a href="#" className="hover:text-[#91a042] transition-colors">
                                            <span className="sr-only">LinkedIn</span>
                                            <FaLinkedinIn className="w-4 h-4 text-blue-400" />
                                        </a>
                                    </div>
                                </div>

                                <a
                                    href={chef.link}
                                    className="text-[#91a042] hover:text-[#222222] transition-colors text-lg font-bold"
                                >
                                    →
                                </a>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};