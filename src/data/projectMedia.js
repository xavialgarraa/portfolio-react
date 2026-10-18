// Material extra opcional por proyecto (galería de capturas + clip de demo
// en GIF). Solo se renderiza en ProjectDetail si existe entrada aquí.

import VictorSoCategoria from "../assets/projects/victorso/categoria.png";
import VictorSoProducto from "../assets/projects/victorso/producto.png";
import VictorSoCarrito from "../assets/projects/victorso/carrito.png";
import VictorSoCheckout from "../assets/projects/victorso/checkout.png";
import VictorSoMobileHome from "../assets/projects/victorso/mobile-home.png";
import VictorSoMobileProducto from "../assets/projects/victorso/mobile-producto.png";
import VictorSoDemoGif from "../assets/projects/victorso/demo-flow.gif";

export const PROJECT_MEDIA = {
  "victorso-shopify-storefront": {
    gallery: [
      VictorSoCategoria,
      VictorSoProducto,
      VictorSoCarrito,
      VictorSoCheckout,
      VictorSoMobileHome,
      VictorSoMobileProducto,
    ],
    gif: VictorSoDemoGif,
  },
};
