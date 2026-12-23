// Material extra opcional por proyecto (galería de capturas + clip de demo
// en vídeo). Solo se renderiza en ProjectDetail si existe entrada aquí.
// Los clips se guardan como .mp4 (convertidos desde el GIF original con
// ffmpeg, ~93% más ligeros a igual calidad visual) y se reproducen con
// autoplay+loop+muted, igual que un GIF pero sin el peso de descarga.

import VictorSoCategoria from "../assets/projects/victorso/categoria.webp";
import VictorSoProducto from "../assets/projects/victorso/producto.webp";
import VictorSoCarrito from "../assets/projects/victorso/carrito.webp";
import VictorSoCheckout from "../assets/projects/victorso/checkout.webp";
import VictorSoMobileHome from "../assets/projects/victorso/mobile-home.webp";
import VictorSoMobileProducto from "../assets/projects/victorso/mobile-producto.webp";
import VictorSoDemoVideo from "../assets/projects/victorso/demo-flow.mp4";

import CommentaryEntrevista from "../assets/projects/commentary/entrevista.webp";
import CommentaryCabina from "../assets/projects/commentary/cabina.webp";

import AssessoriaIncidencias from "../assets/projects/assessoria-vinas/incidencias.jpg";
import AssessoriaIncidenciaDetalle from "../assets/projects/assessoria-vinas/incidencia-detalle.jpg";
import AssessoriaNuevaIncidencia from "../assets/projects/assessoria-vinas/nueva-incidencia.jpg";
import AssessoriaComunidad from "../assets/projects/assessoria-vinas/comunidad.jpg";
import AssessoriaDemoVideo from "../assets/projects/assessoria-vinas/demo-flow.mp4";

export const PROJECT_MEDIA = {
  "sports-commentary": { gallery: [CommentaryCabina, CommentaryEntrevista] },
  "victorso-shopify-storefront": {
    gallery: [
      VictorSoCategoria,
      VictorSoProducto,
      VictorSoCarrito,
      VictorSoCheckout,
      VictorSoMobileHome,
      VictorSoMobileProducto,
    ],
    clip: VictorSoDemoVideo,
  },
  "assessoria-vinas-management": {
    gallery: [
      AssessoriaIncidencias,
      AssessoriaIncidenciaDetalle,
      AssessoriaNuevaIncidencia,
      AssessoriaComunidad,
    ],
    clip: AssessoriaDemoVideo,
  },
};
