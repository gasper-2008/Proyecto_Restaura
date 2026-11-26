import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { Home } from "./pages/Home";
import { Nosotros } from "./pages/Nosotros";
import { Servicios } from "./pages/Servicios";
import { ChefsPage } from "./pages/ChefsPage";
import { Especiales } from "./pages/Especiales";
import { Contactenos } from "./pages/Contactenos";
import { Pagina404 } from "./pages/Pagina404";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "nosotros", element: <Nosotros /> },
      { path: "servicios", element: <Servicios /> },
      { path: "chefs", element: <ChefsPage /> },
      { path: "especiales", element: <Especiales /> },
      { path: "contactenos", element: <Contactenos /> },
      { path: "*", element: <Pagina404 /> },
    ],
  },
]);