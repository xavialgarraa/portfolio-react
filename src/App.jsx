import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Home } from "./pages/Home";
import { LanguageProvider } from "./context/LanguageContext";
import { GlobalLightbox } from "./components/GlobalLightbox";

// Cargadas bajo demanda: la home (ruta "/") es la entrada de la gran
// mayoría de visitas y se prerenderiza de forma estática, así que se
// mantiene fuera del code-splitting. El resto de páginas solo se
// descargan cuando alguien navega a ellas.
const ProjectDetail = lazy(() =>
  import("./pages/ProjectDetail").then((m) => ({ default: m.ProjectDetail }))
);
const AxProd = lazy(() => import("./pages/AxProd").then((m) => ({ default: m.AxProd })));
const NotFound = lazy(() => import("./pages/NotFound").then((m) => ({ default: m.NotFound })));
const LaResacaDeportiva = lazy(() =>
  import("./pages/LaResacaDeportiva").then((m) => ({ default: m.LaResacaDeportiva }))
);
const Noticia = lazy(() => import("./pages/Noticia").then((m) => ({ default: m.Noticia })));
const NoticiaForm = lazy(() =>
  import("./pages/NoticiaForm").then((m) => ({ default: m.NoticiaForm }))
);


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
        <GlobalLightbox />
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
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
        </Suspense>
      </BrowserRouter>
    </LanguageProvider>

  );
}

export default App;
