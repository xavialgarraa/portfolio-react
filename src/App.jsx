import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Home } from "./pages/Home";
import { ProjectDetail } from "./pages/ProjectDetail";
import { AxProd } from "./pages/AxProd";
import { NotFound } from "./pages/NotFound";
import { LanguageProvider } from "./context/LanguageContext";
import { LaResacaDeportiva } from "./pages/LaResacaDeportiva";
import { Noticia } from "./pages/Noticia";
import { NoticiaForm } from "./pages/NoticiaForm";


function App() {
  // Cuando el navegador restaura la página desde el bfcache (p.ej. al
  // volver atrás en móvil), React no vuelve a montar nada: el DOM se
  // restaura tal cual estaba congelado. Si una sección usó
  // whileInView/IntersectionObserver y aún no había disparado la
  // animación al salir de la página, se queda invisible para siempre.
  // Forzar una recarga real al restaurar desde bfcache evita ese estado.
  useEffect(() => {
    const handlePageShow = (e) => {
      if (e.persisted) {
        window.location.reload();
      }
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  return (
    <LanguageProvider>
      <BrowserRouter basename="/portfolio-react">
        <Routes>
          {/* Pàgina principal */}
          <Route path="/" element={<Home />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />

          {/* Ruta per AxProd */}
          <Route path="/axprod" element={<AxProd />} />
          <Route path="/axprod/laresacadeportiva" element={<LaResacaDeportiva />} />
          <Route path="/axprod/laresacadeportiva/noticia/:id" element={<Noticia />} />

          <Route path="/axprod/laresacadeportiva/nueva" element={<NoticiaForm />} />
          <Route path="/axprod/laresacadeportiva/editar/:id" element={<NoticiaForm />} />

          {/* Ruta per 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>

  );
}

export default App;
