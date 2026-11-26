import { Outlet, ScrollRestoration, useLocation } from "react-router";
import { MainFooter } from "./MainFooter";
import { MainHeader } from "./MainHeader";
import { MainNav } from "./MainNav";

export const RootLayout = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div className="relative min-h-screen w-full">
      {isHome ? (
        <>
          <MainHeader />
          <MainNav />
        </>
      ) : (
        <MainNav alwaysVisible />
      )}

      <main>
        <Outlet />
      </main>

      <MainFooter />
      <ScrollRestoration />
    </div>
  );
};