import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import ListeArticles from "./pages/ListeArticles";
import Article from "./pages/Article";
import Auteur from "./pages/Auteur";
import Tag from "./pages/Tag";
import PageIntrouvable from "./pages/PageIntrouvable";
import "./App.css";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/articles" element={<ListeArticles />} />
          <Route path="/articles/:slug" element={<Article />} />
          <Route path="/auteurs/:id" element={<Auteur />} />
          <Route path="/tags/:tag" element={<Tag />} />
          <Route path="*" element={<PageIntrouvable />} />
        </Routes>
      </main>
    </>
  );
}