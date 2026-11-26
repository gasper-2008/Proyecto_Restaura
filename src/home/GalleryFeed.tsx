import gallery1 from "../assets/gallery2.jpg";
import gallery2 from "../assets/gallery3.jpg";
import gallery3 from "../assets/gallery4.jpg";
import gallery4 from "../assets/gallery5.jpg";

export const GalleryFeed = () => {
  const images = [
    { id: 1, src: gallery1, alt: "Panes artesanales" },
    { id: 2, src: gallery2, alt: "Cupcake decorado" },
    { id: 3, src: gallery3, alt: "Ingredientes de repostería" },
    { id: 4, src: gallery4, alt: "Tabla de embutidos y panes" },
  ];

  const infiniteImages = [...images, ...images];

  return (
    <section className="w-full overflow-hidden bg-[#111111] py-0 font-serif">
      <style>{`
        @keyframes gallerySlide {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-gallery-slide {
          animation: gallerySlide 25s linear infinite;
        }
        .animate-gallery-slide:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="w-full overflow-hidden">
        <div className="animate-gallery-slide flex w-max">
          {infiniteImages.map((img, index) => (
            <div
              key={`${img.id}-${index}`}
              className="group relative w-[25vw] min-w-50 h-[25vw] min-h-50 shrink-0 overflow-hidden cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/40 opacity-30 transition-opacity duration-300 group-hover:opacity-0"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};