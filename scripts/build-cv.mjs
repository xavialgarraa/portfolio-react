// Genera el CV en catalán, español e inglés a partir de un único contenido.
// Una sola columna, texto real (sin imágenes ni tablas) y encabezados
// estándar para que lo lean bien los ATS. Requiere Chrome/Edge instalado.
//
//   node scripts/build-cv.mjs
//
// Salida: scripts/cv/cv-{ca,es,en}.html y .pdf (borrador; no toca src/assets).

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const OUT_HTML = "scripts/cv";
// Los CV publicados en src/assets se mantienen a mano; este script ya NO los
// sobrescribe: deja sus PDF en scripts/cv/ solo como borrador.
const OUT_PDF = "scripts/cv";

const CONTACT = {
  name: "Xavi Algarra Pérez",
  phone: "+34 627 503 320",
  email: "xavialgarraperez@gmail.com",
  links: ["linkedin.com/in/xavialgarra", "github.com/xavialgarraa", "xavialgarraa.github.io/portfolio-react"],
};

const L = {
  en: {
    lang: "en",
    title: "Data & Automation Analyst",
    place: "Barcelona, Spain",
    h: { profile: "Profile", skills: "Core skills", exp: "Experience", proj: "Selected projects", edu: "Education", lang: "Languages" },
    profile:
      "Computer Engineer (UPF, 2026) working as a Data & Cloud Analyst for a public administration: Power BI dashboards, interactive maps and automated monitoring of Azure data loads. I also design and run full-stack products for real clients, and I spent four years producing live football broadcasts, so I am used to explaining data clearly and working under pressure. Looking for a data, BI or automation role in Barcelona or remote.",
    skills: [
      ["Data & BI", "Power BI, DAX, Power Query (M), SQL, MySQL, Deneb / Vega, Excel"],
      ["Cloud & automation", "Azure Data Factory, Azure CLI, ARM, Python, PowerShell, Cloudflare Workers, Git"],
      ["Development", "Python, TypeScript, JavaScript, React, Node.js, PostgreSQL, C++, Java"],
      ["Machine learning & vision", "YOLO, OpenCV, scikit-learn"],
    ],
    exp: [
      {
        role: "Analyst",
        org: "SDG Group — Barcelona (hybrid)",
        when: "Sep 2026 – Present",
        items: [
          "Build Power BI dashboards for a public administration: star-schema models, DAX measures (running totals, year-over-year, % of target), Power Query parameters, bookmarks and in-report help.",
          "Created interactive choropleth maps (Deneb / Vega, TopoJSON) with four zoom levels that cross-filter the whole report, and documented the setup so the team can reuse them.",
          "Automated the daily check of 15 Azure Data Factory pipelines and their infrastructure (Python, Azure CLI, ARM): it classifies runs against their usual duration, fills the incident log and emails a summary. Scheduled Monday to Friday, read-only, with a one-click installer.",
          "Validate figures against source databases (MySQL / SQL) and catch duplicate keys before they reach the reports.",
        ],
      },
      {
        role: "IT Support Engineering Intern",
        org: "CPNL",
        when: "Sep 2025 – Feb 2026",
        items: [
          "Managed identities and devices in Microsoft Entra ID and resolved incidents in GLPI.",
          "Automated workstation and printer deployment with PowerShell, improving operational efficiency.",
        ],
      },
      {
        role: "Sports Broadcaster & Graphics Operator",
        org: "Fitel Televisión",
        when: "Mar 2021 – Feb 2025",
        items: ["Four seasons of live football broadcasts: commentary, real-time graphics (OBS, Uno Overlays) and video editing (Adobe Premiere Pro)."],
      },
      {
        role: "Summer Camp Youth Leader",
        org: "Casals d'estiu",
        when: "Summers 2023 – Present",
        items: ["Coordinated groups of children: teamwork, improvisation and leadership."],
      },
    ],
    proj: [
      ["Internal management platform — Assessoria Viñas (real client, in production)", "React, TypeScript, Node.js, Prisma, PostgreSQL. Syncs with the client's ERP through its API (incremental, never deletes), role-based access, incident tracking, Word minutes generation, Google Drive / Outlook integration. Used daily by the team."],
      ["Shopify Hydrogen store and distributor sync — Víctor SO (real client)", "Headless store with stock and price sync by EAN from the ERP, an FTP/API supplier feed and a nightly Cloudflare Worker; price alerts by email and full audit history."],
      ["Tactical analysis of amateur football from VEO footage (Bachelor's thesis, 8.9/10)", "Python, YOLO, OpenCV, scikit-learn, Streamlit. Player tracking, video distortion corrected by reverse-engineering VEO's GLSL shader, pitch homography calibrated from pitch markings, team classification with HSV hue histograms (KMeans prototypes, Hellinger distance) and LLM-written tactical reports. github.com/xavialgarraa/analisis_veocam"],
      ["El Palco — pay-per-view platform for live events (in progress)", "Next.js, Stripe, Supabase, Cloudflare Stream. Ticket sales, signed live streams and real-time chat."],
    ],
    edu: [["B.Sc. Computer Engineering — Universitat Pompeu Fabra, Barcelona", "2022 – 2026", "Thesis in computer vision: 8.9/10"]],
    langs: "Catalan (native) · Spanish (native) · English (intermediate)",
  },
  es: {
    lang: "es",
    title: "Analista de Datos y Automatización",
    place: "Barcelona, España",
    h: { profile: "Perfil", skills: "Competencias clave", exp: "Experiencia", proj: "Proyectos destacados", edu: "Formación", lang: "Idiomas" },
    profile:
      "Ingeniero Informático (UPF, 2026) que trabaja como Analyst de datos y cloud para una administración pública: cuadros de mando en Power BI, mapas interactivos y monitorización automatizada de cargas en Azure. También diseño y mantengo productos full-stack para clientes reales, y pasé cuatro años haciendo retransmisiones de fútbol en directo, así que estoy acostumbrado a explicar datos con claridad y a trabajar bajo presión. Busco un puesto de datos, BI o automatización en Barcelona o en remoto.",
    skills: [
      ["Datos y BI", "Power BI, DAX, Power Query (M), SQL, MySQL, Deneb / Vega, Excel"],
      ["Cloud y automatización", "Azure Data Factory, Azure CLI, ARM, Python, PowerShell, Cloudflare Workers, Git"],
      ["Desarrollo", "Python, TypeScript, JavaScript, React, Node.js, PostgreSQL, C++, Java"],
      ["Machine learning y visión", "YOLO, OpenCV, scikit-learn"],
    ],
    exp: [
      {
        role: "Analyst",
        org: "SDG Group — Barcelona (híbrido)",
        when: "Sep 2026 – Actualidad",
        items: [
          "Construyo cuadros de mando en Power BI para una administración pública: modelos en estrella, medidas DAX (acumulados, interanual, % sobre objetivo), parámetros de Power Query, marcadores y ayuda integrada en el informe.",
          "Creé mapas coropléticos interactivos (Deneb / Vega, TopoJSON) con cuatro niveles de zoom que filtran todo el informe, y documenté la configuración para que el equipo los reutilice.",
          "Automaticé la revisión diaria de 15 pipelines de Azure Data Factory y su infraestructura (Python, Azure CLI, ARM): clasifica las ejecuciones frente a su duración habitual, rellena el registro de incidencias y envía un resumen por correo. Programada de lunes a viernes, solo lectura y con instalador de un clic.",
          "Valido las cifras contra las bases de datos origen (MySQL / SQL) y detecto claves duplicadas antes de que lleguen a los informes.",
        ],
      },
      {
        role: "Prácticas de Soporte IT",
        org: "CPNL",
        when: "Sep 2025 – Feb 2026",
        items: [
          "Gestión de identidades y dispositivos en Microsoft Entra ID y resolución de incidencias en GLPI.",
          "Automatización del despliegue de equipos e impresoras con PowerShell, mejorando la eficiencia operativa.",
        ],
      },
      {
        role: "Narrador deportivo y operador de grafismos",
        org: "Fitel Televisión",
        when: "Mar 2021 – Feb 2025",
        items: ["Cuatro temporadas de retransmisiones de fútbol en directo: comentario, grafismos en tiempo real (OBS, Uno Overlays) y edición de vídeo (Adobe Premiere Pro)."],
      },
      {
        role: "Monitor de ocio",
        org: "Casals d'estiu",
        when: "Veranos 2023 – Actualidad",
        items: ["Coordinación de grupos de niños: trabajo en equipo, improvisación y liderazgo."],
      },
    ],
    proj: [
      ["Plataforma de gestión interna — Assessoria Viñas (cliente real, en producción)", "React, TypeScript, Node.js, Prisma, PostgreSQL. Se sincroniza con el ERP del cliente por API (incremental, nunca borra), acceso por roles, seguimiento de incidencias, generación de actas en Word e integración con Google Drive y Outlook. Uso diario del equipo."],
      ["Tienda Shopify Hydrogen y sincronización con distribuidores — Víctor SO (cliente real)", "Tienda headless con sincronización de stock y precio por EAN desde el ERP, un feed de proveedor por FTP/API y un Cloudflare Worker nocturno; avisos de precio por correo e historial de auditoría."],
      ["Análisis táctico de fútbol amateur con cámara VEO (TFG, 8,9/10)", "Python, YOLO, OpenCV, scikit-learn, Streamlit. Seguimiento de jugadores, distorsión del vídeo corregida con ingeniería inversa del shader GLSL de VEO, homografía calibrada con marcas del campo, clasificación de equipos con histogramas de tono HSV (prototipos con KMeans, distancia de Hellinger) e informes tácticos generados con LLM. github.com/xavialgarraa/analisis_veocam"],
      ["El Palco — plataforma pay-per-view para eventos en directo (en curso)", "Next.js, Stripe, Supabase, Cloudflare Stream. Venta de entradas, directos con URLs firmadas y chat en tiempo real."],
    ],
    edu: [["Grado en Ingeniería Informática — Universitat Pompeu Fabra, Barcelona", "2022 – 2026", "TFG en visión por computador: 8,9/10"]],
    langs: "Catalán (nativo) · Español (nativo) · Inglés (intermedio)",
  },
  ca: {
    lang: "ca",
    title: "Analista de Dades i Automatització",
    place: "Barcelona, Espanya",
    h: { profile: "Perfil", skills: "Competències clau", exp: "Experiència", proj: "Projectes destacats", edu: "Formació", lang: "Idiomes" },
    profile:
      "Enginyer Informàtic (UPF, 2026) que treballa com a Analyst de dades i cloud per a una administració pública: quadres de comandament a Power BI, mapes interactius i monitorització automatitzada de càrregues a Azure. També dissenyo i mantinc productes full-stack per a clients reals, i vaig passar quatre anys fent retransmissions de futbol en directe, així que estic acostumat a explicar dades amb claredat i a treballar sota pressió. Busco un lloc de dades, BI o automatització a Barcelona o en remot.",
    skills: [
      ["Dades i BI", "Power BI, DAX, Power Query (M), SQL, MySQL, Deneb / Vega, Excel"],
      ["Cloud i automatització", "Azure Data Factory, Azure CLI, ARM, Python, PowerShell, Cloudflare Workers, Git"],
      ["Desenvolupament", "Python, TypeScript, JavaScript, React, Node.js, PostgreSQL, C++, Java"],
      ["Machine learning i visió", "YOLO, OpenCV, scikit-learn"],
    ],
    exp: [
      {
        role: "Analyst",
        org: "SDG Group — Barcelona (híbrid)",
        when: "Set 2026 – Actualitat",
        items: [
          "Construeixo quadres de comandament a Power BI per a una administració pública: models en estrella, mesures DAX (acumulats, interanual, % sobre objectiu), paràmetres de Power Query, marcadors i ajuda integrada a l'informe.",
          "Vaig crear mapes coroplètics interactius (Deneb / Vega, TopoJSON) amb quatre nivells de zoom que filtren tot l'informe, i vaig documentar la configuració perquè l'equip els reutilitzi.",
          "Vaig automatitzar la revisió diària de 15 pipelines d'Azure Data Factory i la seva infraestructura (Python, Azure CLI, ARM): classifica les execucions respecte a la durada habitual, omple el registre d'incidències i envia un resum per correu. Programada de dilluns a divendres, només lectura i amb instal·lador d'un clic.",
          "Valido les xifres contra les bases de dades d'origen (MySQL / SQL) i detecto claus duplicades abans que arribin als informes.",
        ],
      },
      {
        role: "Pràctiques de Suport IT",
        org: "CPNL",
        when: "Set 2025 – Feb 2026",
        items: [
          "Gestió d'identitats i dispositius a Microsoft Entra ID i resolució d'incidències a GLPI.",
          "Automatització del desplegament d'equips i impressores amb PowerShell, millorant l'eficiència operativa.",
        ],
      },
      {
        role: "Narrador esportiu i operador de grafismes",
        org: "Fitel Televisió",
        when: "Mar 2021 – Feb 2025",
        items: ["Quatre temporades de retransmissions de futbol en directe: comentari, grafismes en temps real (OBS, Uno Overlays) i edició de vídeo (Adobe Premiere Pro)."],
      },
      {
        role: "Monitor de lleure",
        org: "Casals d'estiu",
        when: "Estius 2023 – Actualitat",
        items: ["Coordinació de grups d'infants: treball en equip, improvisació i lideratge."],
      },
    ],
    proj: [
      ["Plataforma de gestió interna — Assessoria Viñas (client real, en producció)", "React, TypeScript, Node.js, Prisma, PostgreSQL. Se sincronitza amb l'ERP del client per API (incremental, mai esborra), accés per rols, seguiment d'incidències, generació d'actes en Word i integració amb Google Drive i Outlook. Ús diari de l'equip."],
      ["Botiga Shopify Hydrogen i sincronització amb distribuïdors — Víctor SO (client real)", "Botiga headless amb sincronització d'estoc i preu per EAN des de l'ERP, un feed de proveïdor per FTP/API i un Cloudflare Worker nocturn; avisos de preu per correu i historial d'auditoria."],
      ["Anàlisi tàctica de futbol amateur amb càmera VEO (TFG, 8,9/10)", "Python, YOLO, OpenCV, scikit-learn, Streamlit. Seguiment de jugadors, distorsió del vídeo corregida amb enginyeria inversa del shader GLSL de VEO, homografia calibrada amb marques del camp, classificació d'equips amb histogrames de to HSV (prototips amb KMeans, distància de Hellinger) i informes tàctics generats amb LLM. github.com/xavialgarraa/analisis_veocam"],
      ["El Palco — plataforma pay-per-view per a esdeveniments en directe (en curs)", "Next.js, Stripe, Supabase, Cloudflare Stream. Venda d'entrades, directes amb URLs signades i xat en temps real."],
    ],
    edu: [["Grau en Enginyeria Informàtica — Universitat Pompeu Fabra, Barcelona", "2022 – 2026", "TFG en visió per computador: 8,9/10"]],
    langs: "Català (natiu) · Castellà (natiu) · Anglès (intermedi)",
  },
};

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const css = `
@page { size: A4; margin: 9.5mm 13mm; }
* { box-sizing: border-box; }
body { font-family: Arial, Helvetica, sans-serif; font-size: 9pt; line-height: 1.28; color: #111; margin: 0; }
h1 { font-size: 21pt; margin: 0; letter-spacing: -.2px; }
.title { font-size: 11.5pt; color: #333; margin: 1px 0 3px; }
.contact { font-size: 8.8pt; color: #333; }
h2 { font-size: 9.6pt; text-transform: uppercase; letter-spacing: .07em; border-bottom: 1px solid #111; padding-bottom: 1.5px; margin: 8px 0 3px; }
.row { display: flex; justify-content: space-between; gap: 12px; margin-top: 5px; }
.row b { font-weight: 700; }
.row .when { white-space: nowrap; color: #222; }
.org { font-weight: 400; color: #222; }
ul { margin: 1px 0 0; padding-left: 15px; }
li { margin: .7px 0; }
p { margin: 1.5px 0; }
.skills p { display: grid; grid-template-columns: 138px 1fr; gap: 0 6px; }
.small { color: #333; }
`;

function html(d) {
  const c = CONTACT;
  return `<!doctype html><html lang="${d.lang}"><head><meta charset="utf-8"><title>${esc(c.name)} - CV</title><style>${css}</style></head><body>
<h1>${esc(c.name)}</h1>
<div class="title">${esc(d.title)}</div>
<div class="contact">${esc(d.place)} · ${esc(c.phone)} · ${esc(c.email)} · ${c.links.map(esc).join(" · ")}</div>

<h2>${d.h.profile}</h2>
<p>${esc(d.profile)}</p>

<h2>${d.h.skills}</h2>
<div class="skills">${d.skills.map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join("")}</div>

<h2>${d.h.exp}</h2>
${d.exp
  .map(
    (e) => `<div class="row"><span><b>${esc(e.role)}</b>, <span class="org">${esc(e.org)}</span></span><span class="when">${esc(e.when)}</span></div>
<ul>${e.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`
  )
  .join("")}

<h2>${d.h.proj}</h2>
${d.proj.map(([t, x]) => `<div class="row"><b>${esc(t)}</b></div><p class="small">${esc(x)}</p>`).join("")}

<h2>${d.h.edu}</h2>
${d.edu.map(([t, w, n]) => `<div class="row"><b>${esc(t)}</b><span class="when">${esc(w)}</span></div><p class="small">${esc(n)}</p>`).join("")}

<h2>${d.h.lang}</h2>
<p>${esc(d.langs)}</p>
</body></html>`;
}

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].filter(Boolean);
const chrome = candidates.find((p) => fs.existsSync(p));
if (!chrome) throw new Error("No se encuentra Chrome/Edge. Define CHROME_PATH.");

fs.mkdirSync(OUT_HTML, { recursive: true });
for (const [lang, d] of Object.entries(L)) {
  const htmlPath = path.resolve(OUT_HTML, `cv-${lang}.html`);
  const pdfPath = path.resolve(OUT_PDF, `cv-${lang}.pdf`);
  fs.writeFileSync(htmlPath, html(d));
  execFileSync(chrome, ["--headless", "--disable-gpu", "--no-pdf-header-footer", `--print-to-pdf=${pdfPath}`, pathToFileURL(htmlPath).href], { stdio: "ignore" });
  const pages = (fs.readFileSync(pdfPath).toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length;
  console.log(`cv-${lang}.pdf → ${pages} página(s)`);
}
