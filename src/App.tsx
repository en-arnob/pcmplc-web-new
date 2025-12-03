import { createBrowserRouter, RouterProvider } from "react-router";
import PublicLayout from "./Layouts/PublicLayout";
import AdminLayout from "./Layouts/AdminLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";

// About pages
import History from "./pages/about/History";
import VisionMission from "./pages/about/VisionMission";
import Awards from "./pages/about/Awards";
import Logistics from "./pages/about/Logistics";
import BoardOfDirectors from "./pages/about/BoardOfDirectors";
import Committees from "./pages/about/Committees";
import ProductionProcess from "./pages/about/ProductionProcess";

// Product pages
import PCCBM from "./pages/products/PCCBM";
import PCCAM from "./pages/products/PCCAM";
import OPC from "./pages/products/OPC";
import PPC from "./pages/products/PPC";

const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "about/history", element: <History /> },
      { path: "about/vision-mission", element: <VisionMission /> },
      { path: "about/awards", element: <Awards /> },
      { path: "about/logistics", element: <Logistics /> },
      { path: "about/board-of-directors", element: <BoardOfDirectors /> },
      { path: "about/committees", element: <Committees /> },
      { path: "about/production-process", element: <ProductionProcess /> },
      { path: "products/pcc-bm", element: <PCCBM /> },
      { path: "products/pcc-am", element: <PCCAM /> },
      { path: "products/opc", element: <OPC /> },
      { path: "products/ppc", element: <PPC /> },
      { path: "contact", element: <Contact /> },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <Login /> },
      { path: "dashboard", element: <AdminDashboard /> },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
