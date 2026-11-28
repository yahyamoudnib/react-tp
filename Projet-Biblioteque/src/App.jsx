import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Catalogue from "./pages/Catalogue";
import AjoutLivre from "./pages/AjoutLivre";
import FicheLivre from "./pages/FicheLivre";
import Preter from "./pages/Preter";
import NotFound from "./pages/NotFound";
import "./App.css";

export default function App() {
  const location = useLocation();
  const message = location.state?.message;

  return (
    <>
      <Navbar />
      <main className="main">
        {message && <p className="flash">{message}</p>}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/livres" element={<Catalogue />} />
          <Route path="/livres/nouveau" element={<AjoutLivre />} />
          <Route path="/livres/:id" element={<FicheLivre />} />
          <Route path="/livres/:id/preter" element={<Preter />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}