import { Banner } from "../home/Banner";
import { Nosotros } from "../home/Nosotros";
import { Menu } from "../home/Menu";
import { Offertas } from "../home/Offertas";
import { Chefs } from "../home/Chefs";
import { Reservation } from "../home/Reservacion";
import { GalleryFeed } from "../home/GalleryFeed";
import { Testimonials } from "../home/Testimonials";
import { BlogNews } from "../home/BlogNews";

export const Home = () => {
  return (
    <>
        <Banner />
        <Nosotros/>
        <Offertas/>
        <Menu/>
        <Reservation/>
        <Chefs/>
        <Testimonials/>
        <BlogNews/>
        <GalleryFeed/>
    </>
  );
};