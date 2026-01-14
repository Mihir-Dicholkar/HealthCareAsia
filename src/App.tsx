
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MedicinesByType from "./pages/MedicinesByType";
import { createBrowserRouter } from "react-router-dom";
import Cosmetic from "./pages/Cosmetics";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> }, // "/"
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "cosmetics", element: <Cosmetic /> },

      // ✅ Dynamic route
      { path: "medicines/:type", element: <MedicinesByType /> },
    ],
  },

  // Optional 404
  {
    path: "*",
    element: (
      <div className="p-10 text-center">
        <h1 className="text-3xl font-semibold">404 - Page Not Found</h1>
      </div>
    ),
  },
]);
