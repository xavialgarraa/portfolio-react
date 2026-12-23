// Imágenes de portada por proyecto. Centralizado aquí para que tanto la
// rejilla (ProjectCard) como la página de detalle (ProjectDetail) usen
// la misma imagen. Proyectos sin entrada aquí no muestran imagen.

import CommentaryThumb from "../assets/projects/commentary/entrevista.webp";
import VeoImg from "../assets/projects/veo.jpg";
import KaraokeImg from "../assets/projects/karaoke.jpg";
import ResacaImg from "../assets/projects/laresaca.webp";
import VictorSoHome from "../assets/projects/victorso/home.webp";
import AssessoriaDashboard from "../assets/projects/assessoria-vinas/dashboard.jpg";
import PalcoImg from "../assets/projects/palco.webp";
import SdgDashboardCover from "../assets/projects/sdg/dashboard-cover.svg";
import SdgMapCover from "../assets/projects/sdg/map-cover.svg";
import UpfCover from "../assets/projects/sdg/upf-cover.svg";
import SdgMonitoringCover from "../assets/projects/sdg/monitoring-cover.svg";

export const PROJECT_IMAGES = {
  "veo-tactical-analysis": VeoImg,
  "custom-karaoke": KaraokeImg,
  "la-resaca-deportiva": ResacaImg,
  "victorso-shopify-storefront": VictorSoHome,
  "assessoria-vinas-management": AssessoriaDashboard,
  "el-palco-ppv": PalcoImg,
  "sdg-powerbi-dashboards": SdgDashboardCover,
  "sdg-interactive-maps": SdgMapCover,
  "sdg-azure-monitoring": SdgMonitoringCover,
  "upf-university-projects": UpfCover,
};

// Miniaturas solo para la lista de proyectos (sin portada en la página de detalle).
export const PROJECT_THUMBS = {
  "sports-commentary": CommentaryThumb,
};
