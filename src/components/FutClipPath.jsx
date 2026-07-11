/**
 * Silueta de carta de jugador tipo escudo (inspirada en FUT, dibujada
 * a mano — sin assets de terceros). Se referencia con
 * clip-path: url(#fut-shape). clipPathUnits=objectBoundingBox la hace
 * responsive a cualquier tamaño de carta.
 */
export const FutClipPath = () => (
  <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
    <defs>
      <clipPath id="fut-shape" clipPathUnits="objectBoundingBox">
        <path d="M0.12,0 L0.88,0 C0.88,0.05 0.92,0.08 0.97,0.08 C0.985,0.08 1,0.09 1,0.105 L1,0.62 C1,0.70 0.98,0.76 0.93,0.80 L0.60,0.965 C0.545,0.99 0.53,1 0.5,1 C0.47,1 0.455,0.99 0.40,0.965 L0.07,0.80 C0.02,0.76 0,0.70 0,0.62 L0,0.105 C0,0.09 0.015,0.08 0.03,0.08 C0.08,0.08 0.12,0.05 0.12,0 Z" />
      </clipPath>
    </defs>
  </svg>
);
