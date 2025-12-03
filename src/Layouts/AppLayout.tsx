import { useEffect } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AppLayout() {
  const location = useLocation();

  useEffect(() => {
    // Force a scroll event to wake up framer-motion observers
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event("scroll"));
  }, [location.pathname]);

  return (
    <div>
      <Navbar />
      <ScrollRestoration />
      <main key={location.pathname}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
