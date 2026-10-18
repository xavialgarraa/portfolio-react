// Fuente única de datos de proyectos. Los campos no textuales (category,
// stack, links, featured, status, year) son los mismos en los 3 idiomas;
// los campos textuales viven en `i18n.<lang>`.
//
// category: "data-cloud" | "cv-ml" | "software" | "broadcast"
// status:   "completed" | "in-progress"

export const projects = [
  {
    id: "veo-tactical-analysis",
    category: "cv-ml",
    featured: true,
    status: "completed",
    year: 2026,
    stack: ["Python", "YOLO", "OpenCV", "scikit-learn", "KMeans", "Streamlit", "LLM", "GLSL"],
    links: {
      github: "https://github.com/xavialgarraa/analisis_veocam",
      demo: null,
      linkedin:
        "https://www.linkedin.com/in/xavialgarra/overlay/Project/761420320/treasury/?profileId=ACoAAFfxGM8BI3iTt-Fd8_dYPAZQ1vfXUttSjRU",
    },
    i18n: {
      ca: {
        title: "Anàlisi tàctica de futbol amateur des de la càmera VEO",
        summary:
          "Pipeline de visió per computador que converteix el vídeo de la càmera VEO en anàlisi tàctica, sense maquinari addicional.",
        problem:
          "Els clubs de futbol amateur graven els partits amb la càmera fixa VEO, però no tenen cap manera de convertir aquest vídeo en dades tàctiques: no hi ha pressupost per a sistemes de tracking professionals ni personal tècnic especialitzat.",
        solution:
          "Pipeline que detecta i segueix jugadors amb YOLO, fa enginyeria inversa del shader GLSL de VEO per recuperar l'homografia del camp, agrupa equips amb KMeans sobre el color de la samarreta i genera un informe tàctic en llenguatge natural amb un LLM, tot exposat en una app Streamlit.",
        result:
          "Treball de Fi de Grau amb nota 8,9/10. Pipeline funcional d'extrem a extrem, pensat per a clubs de base sense recursos tècnics ni maquinari addicional.",
      },
      es: {
        title: "Análisis táctico de fútbol amateur desde la cámara VEO",
        summary:
          "Pipeline de visión por computador que convierte el vídeo de la cámara VEO en análisis táctico, sin hardware adicional.",
        problem:
          "Los clubes de fútbol amateur graban los partidos con la cámara fija VEO, pero no tienen ninguna forma de convertir ese vídeo en datos tácticos: sin presupuesto para sistemas de tracking profesionales ni personal técnico especializado.",
        solution:
          "Pipeline que detecta y sigue jugadores con YOLO, hace ingeniería inversa del shader GLSL de VEO para recuperar la homografía del campo, agrupa equipos con KMeans sobre el color de la camiseta, y genera un informe táctico en lenguaje natural con un LLM, todo expuesto en una app Streamlit.",
        result:
          "Trabajo de Fin de Grado con nota 8,9/10. Pipeline funcional de extremo a extremo, pensado para clubes de base sin recursos técnicos ni hardware adicional.",
      },
      en: {
        title: "Tactical analysis of amateur football from the VEO camera",
        summary:
          "Computer vision pipeline that turns raw VEO footage into tactical analysis, no extra hardware required.",
        problem:
          "Amateur football clubs record matches with the fixed VEO camera, but have no way to turn that footage into tactical data: no budget for professional tracking systems and no specialist technical staff.",
        solution:
          "Pipeline that detects and tracks players with YOLO, reverse-engineers VEO's GLSL shader to recover the pitch homography, clusters teams with KMeans on jersey color, and generates a tactical report in natural language with an LLM, all exposed through a Streamlit app.",
        result:
          "Bachelor's thesis graded 8.9/10. End-to-end working pipeline, built for grassroots clubs with no technical resources or extra hardware.",
      },
    },
  },
  {
    id: "custom-karaoke",
    category: "software",
    featured: false,
    status: "completed",
    year: 2024,
    stack: ["React", "Node.js", "WebSockets", "JavaScript", "DigitalOcean"],
    links: {
      github: "https://github.com/xavialgarraa/karaoke-bar",
      demo: "http://142.93.172.224/",
    },
    i18n: {
      ca: {
        title: "Karaoke Software a mida",
        summary:
          "Software de karaoke a mida per a un bar real, amb cua en temps real i control des del mòbil dels clients.",
        problem:
          "Un bar necessitava gestionar les peticions de karaoke dels clients sense que l'encarregat hagués d'atendre una cua manual ni fer servir apps genèriques poc adaptades al seu flux de treball.",
        solution:
          "Aplicació de karaoke a mida amb cua en temps real via WebSockets, cerca de cançons per títol i artista, i control des del mòbil de cada client, desplegada en un droplet de DigitalOcean.",
        result: "En ús real i continu (24/7) en el bar des de 2024.",
      },
      es: {
        title: "Karaoke Software a medida",
        summary:
          "Software de karaoke a medida para un bar real, con cola en tiempo real y control desde el móvil de los clientes.",
        problem:
          "Un bar necesitaba gestionar las peticiones de karaoke de los clientes sin que el encargado tuviera que atender una cola manual ni usar apps genéricas poco adaptadas a su flujo de trabajo.",
        solution:
          "Aplicación de karaoke a medida con cola en tiempo real vía WebSockets, búsqueda de canciones por título y artista, y control desde el móvil de cada cliente, desplegada en un droplet de DigitalOcean.",
        result: "En uso real y continuo (24/7) en el bar desde 2024.",
      },
      en: {
        title: "Custom karaoke software",
        summary:
          "Custom-built karaoke software for a real bar, with a real-time queue and phone control for customers.",
        problem:
          "A bar needed to manage customers' karaoke requests without the manager having to run a manual queue or rely on generic apps that didn't fit their workflow.",
        solution:
          "Custom karaoke app with a real-time queue over WebSockets, search by song title and artist, and phone-based control for each customer, deployed on a DigitalOcean droplet.",
        result: "In continuous real-world use (24/7) at the bar since 2024.",
      },
    },
  },
  {
    id: "la-resaca-deportiva",
    category: "broadcast",
    featured: false,
    status: "completed",
    year: 2023,
    stack: ["Directo", "Redacción", "YouTube", "Redes"],
    links: {
      github: null,
      demo: null,
      website: "https://laresacadeportiva.com",
    },
    i18n: {
      ca: {
        title: "La Resaca Deportiva",
        summary:
          "Programa setmanal d'actualitat esportiva comarcal, presentat i redactat per mi, en directe i a xarxes.",
        problem:
          "La comarca no tenia un espai setmanal fix que recollís l'actualitat esportiva local de forma professional.",
        solution:
          "Presentació i redacció d'un programa setmanal sobre l'actualitat esportiva comarcal, amb emissió en directe i difusió a xarxes socials.",
        result: "Programa setmanal actiu des del 2023, amb emissió en directe sostinguda.",
      },
      es: {
        title: "La Resaca Deportiva",
        summary:
          "Programa semanal de actualidad deportiva comarcal, presentado y redactado por mí, en directo y en redes.",
        problem:
          "La comarca no tenía un espacio semanal fijo que recogiera la actualidad deportiva local de forma profesional.",
        solution:
          "Presentación y redacción de un programa semanal sobre la actualidad deportiva comarcal, con emisión en directo y difusión en redes sociales.",
        result: "Programa semanal activo desde 2023, con emisión en directo sostenida.",
      },
      en: {
        title: "La Resaca Deportiva",
        summary:
          "Weekly local sports show, hosted and written by me, broadcast live and shared on social media.",
        problem:
          "The local area had no fixed weekly show covering regional sports news professionally.",
        solution:
          "Hosting and writing a weekly show covering local sports news, broadcast live and shared on social media.",
        result: "Weekly show running since 2023, with sustained live broadcasts.",
      },
    },
  },
  {
    id: "upf-university-projects",
    category: "software",
    featured: false,
    status: "completed",
    year: "2022-2026",
    stack: ["C++", "Java", "Python", "Algorithms", "OOP"],
    links: {
      github: "https://github.com/xavialgarraa",
      demo: null,
    },
    i18n: {
      ca: {
        title: "Projectes universitaris a la UPF",
        summary:
          "Col·lecció de projectes acadèmics del grau en Enginyeria Informàtica, en C++, Java i Python.",
        problem:
          "Calia aplicar en codi real els fonaments teòrics del grau: estructures de dades, algorismes, sistemes operatius i gràfics per computador.",
        solution:
          "Col·lecció de projectes acadèmics en C++, Java i Python que cobreixen estructures de dades, algorismes, sistemes operatius, gràfics per computador i enginyeria del programari.",
        result: "Grau en Enginyeria Informàtica completat a la UPF Barcelona (2022–2026).",
      },
      es: {
        title: "Proyectos universitarios en la UPF",
        summary:
          "Colección de proyectos académicos del grado en Ingeniería Informática, en C++, Java y Python.",
        problem:
          "Había que aplicar en código real los fundamentos teóricos del grado: estructuras de datos, algoritmos, sistemas operativos y gráficos por computador.",
        solution:
          "Colección de proyectos académicos en C++, Java y Python que cubren estructuras de datos, algoritmos, sistemas operativos, gráficos por computador e ingeniería del software.",
        result: "Grado en Ingeniería Informática completado en la UPF Barcelona (2022–2026).",
      },
      en: {
        title: "University projects at UPF",
        summary:
          "Collection of academic projects from the Computer Engineering degree, in C++, Java and Python.",
        problem:
          "Needed to apply the degree's theoretical foundations in real code: data structures, algorithms, operating systems and computer graphics.",
        solution:
          "Collection of academic projects in C++, Java and Python covering data structures, algorithms, operating systems, computer graphics and software engineering.",
        result: "Computer Engineering degree completed at UPF Barcelona (2022–2026).",
      },
    },
  },
  {
    id: "sdg-powerbi-dashboards",
    category: "data-cloud",
    featured: false,
    status: "in-progress",
    year: 2026,
    stack: ["Power BI", "DAX", "SQL"], // TODO: confirmar stack exacto
    links: {
      github: null,
      demo: null,
    },
    i18n: {
      ca: {
        title: "Cuadros de mando en Power BI per al sector públic",
        summary: "TODO — resum en 1-2 línies sense dades del client.",
        problem: "TODO — descriu el problema de negoci/reporting a resoldre, sense dades del client.",
        solution: "TODO — enfocament a alt nivell (model de dades, fonts, tipus de cuadros de mando), sense xifres ni nom del client.",
        result: "TODO — resultat a alt nivell, sense mètriques reals mentre el projecte està en curs.",
      },
      es: {
        title: "Cuadros de mando en Power BI para el sector público",
        summary: "TODO — resumen en 1-2 líneas sin datos del cliente.",
        problem: "TODO — describe el problema de negocio/reporting a resolver, sin datos del cliente.",
        solution: "TODO — enfoque a alto nivel (modelo de datos, fuentes, tipo de cuadros de mando), sin cifras ni nombre del cliente.",
        result: "TODO — resultado a alto nivel, sin métricas reales mientras el proyecto está en curso.",
      },
      en: {
        title: "Power BI dashboards for the public sector",
        summary: "TODO — 1-2 line summary, no client data.",
        problem: "TODO — describe the business/reporting problem being solved, no client data.",
        solution: "TODO — high-level approach (data model, sources, dashboard type), no figures or client name.",
        result: "TODO — high-level outcome, no real metrics while the project is in progress.",
      },
    },
  },
  {
    id: "sdg-databricks-azure-platform",
    category: "data-cloud",
    featured: false,
    status: "in-progress",
    year: 2026,
    stack: ["Databricks", "Azure", "Python", "SQL"], // TODO: confirmar stack exacto
    links: {
      github: null,
      demo: null,
    },
    i18n: {
      ca: {
        title: "Plataforma de dades en Databricks sobre Azure",
        summary: "TODO — resum en 1-2 línies sense dades del client.",
        problem: "TODO — descriu el problema de dades/plataforma a resoldre, sense dades del client.",
        solution: "TODO — enfocament a alt nivell (ingesta, capes de dades, orquestració), sense xifres ni nom del client.",
        result: "TODO — resultat a alt nivell, sense mètriques reals mentre el projecte està en curs.",
      },
      es: {
        title: "Plataforma de datos en Databricks sobre Azure",
        summary: "TODO — resumen en 1-2 líneas sin datos del cliente.",
        problem: "TODO — describe el problema de datos/plataforma a resolver, sin datos del cliente.",
        solution: "TODO — enfoque a alto nivel (ingesta, capas de datos, orquestación), sin cifras ni nombre del cliente.",
        result: "TODO — resultado a alto nivel, sin métricas reales mientras el proyecto está en curso.",
      },
      en: {
        title: "Data platform on Databricks over Azure",
        summary: "TODO — 1-2 line summary, no client data.",
        problem: "TODO — describe the data/platform problem being solved, no client data.",
        solution: "TODO — high-level approach (ingestion, data layers, orchestration), no figures or client name.",
        result: "TODO — high-level outcome, no real metrics while the project is in progress.",
      },
    },
  },
  {
    id: "victorso-shopify-storefront",
    category: "software",
    featured: false,
    status: "completed",
    year: 2026,
    stack: ["Shopify Hydrogen", "Remix", "TypeScript", "Oxygen", "StelOrder API", "Resend"],
    links: {
      github: null,
      demo: null,
      website: "https://www.victorso.es",
    },
    i18n: {
      ca: {
        title: "Botiga Shopify Hydrogen per a Víctor SO",
        summary:
          "Storefront headless en Shopify Hydrogen per a un retailer d'equips DJ i àudio, sincronitzat amb el seu ERP.",
        problem:
          "La botiga anterior funcionava sobre una plataforma antiga (LiveCommerce) sense sincronització automàtica amb el seu ERP (StelOrder), cosa que obligava a mantenir l'estoc i el catàleg a mà en dos llocs.",
        solution:
          "Storefront headless amb Shopify Hydrogen (Remix) desplegat a Oxygen, amb migració i sincronització del catàleg contra StelOrder per SKU/EAN, i notificacions transaccionals (avisos de reposició d'estoc) via Resend.",
        result:
          "Botiga en producció a victorso.es, amb el catàleg migrat i sincronitzat des de l'ERP; en procés de trasllat al domini històric victorso.com per conservar el posicionament SEO.",
      },
      es: {
        title: "Tienda Shopify Hydrogen para Víctor SO",
        summary:
          "Storefront headless en Shopify Hydrogen para un retailer de equipos DJ y audio, sincronizado con su ERP.",
        problem:
          "La tienda anterior funcionaba sobre una plataforma antigua (LiveCommerce) sin sincronización automática con su ERP (StelOrder), lo que obligaba a mantener el stock y el catálogo a mano en dos sitios.",
        solution:
          "Storefront headless con Shopify Hydrogen (Remix) desplegado en Oxygen, con migración y sincronización del catálogo contra StelOrder por SKU/EAN, y notificaciones transaccionales (avisos de reposición de stock) vía Resend.",
        result:
          "Tienda en producción en victorso.es, con el catálogo migrado y sincronizado desde el ERP; en proceso de traslado al dominio histórico victorso.com para conservar el posicionamiento SEO.",
      },
      en: {
        title: "Shopify Hydrogen storefront for Víctor SO",
        summary:
          "Headless Shopify Hydrogen storefront for a DJ and audio equipment retailer, synced with their ERP.",
        problem:
          "The previous store ran on an old platform (LiveCommerce) with no automatic sync to their ERP (StelOrder), forcing stock and catalog data to be kept in sync by hand across two systems.",
        solution:
          "Headless storefront built with Shopify Hydrogen (Remix) deployed on Oxygen, with catalog migration and sync against StelOrder by SKU/EAN, plus transactional restock notification emails via Resend.",
        result:
          "Store live in production at victorso.es, with the catalog migrated and synced from the ERP; currently being moved to the brand's historic domain victorso.com to preserve SEO rankings.",
      },
    },
  },
  {
    id: "assessoria-vinas-management",
    category: "software",
    featured: false,
    status: "completed",
    year: 2026,
    stack: ["React", "Vite", "Node.js", "Prisma", "PostgreSQL", "STEL Order API"],
    links: {
      github: null,
      demo: null,
      website: "https://app.assessoriavinas.cat",
    },
    i18n: {
      ca: {
        title: "App de gestió interna per a Assessoria Viñas",
        summary:
          "App interna de gestió d'incidències per a una administració de finques, sincronitzada amb el seu ERP.",
        problem:
          "Assessoria Viñas gestiona unes 70 comunitats de propietaris amb STEL Order com a ERP, però no tenien cap eina interna per fer seguiment d'incidències amb permisos diferenciats per rol (administració vs. personal).",
        solution:
          "Aplicació de gestió interna amb control d'accés per rols (admin/empleat), seguiment d'incidències per comunitat i sincronització amb el seu STEL Order existent, desplegada en un droplet de DigitalOcean amb domini i SSL propis.",
        result:
          "En ús real en producció a app.assessoriavinas.cat des d'agost de 2026, utilitzada diàriament per l'equip per gestionar incidències de les comunitats.",
      },
      es: {
        title: "App de gestión interna para Assessoria Viñas",
        summary:
          "App interna de gestión de incidencias para una administración de fincas, sincronizada con su ERP.",
        problem:
          "Assessoria Viñas gestiona unas 70 comunidades de propietarios con STEL Order como ERP, pero no tenían ninguna herramienta interna para hacer seguimiento de incidencias con permisos diferenciados por rol (administración vs. personal).",
        solution:
          "Aplicación de gestión interna con control de acceso por roles (admin/empleado), seguimiento de incidencias por comunidad y sincronización con su STEL Order existente, desplegada en un droplet de DigitalOcean con dominio y SSL propios.",
        result:
          "En uso real en producción en app.assessoriavinas.cat desde agosto de 2026, utilizada a diario por el equipo para gestionar incidencias de las comunidades.",
      },
      en: {
        title: "Internal management app for Assessoria Viñas",
        summary:
          "Internal incident-management app for a property administration firm, synced with their ERP.",
        problem:
          "Assessoria Viñas manages around 70 homeowner associations using STEL Order as their ERP, but had no internal tool to track incidents with role-based permissions (admin vs. staff).",
        solution:
          "Internal management app with role-based access control (admin/employee), per-community incident tracking, and sync with their existing STEL Order system, deployed on a DigitalOcean droplet with its own domain and SSL.",
        result:
          "In real production use at app.assessoriavinas.cat since August 2026, used daily by the team to manage community incidents.",
      },
    },
  },
];

export const getProjectById = (id) => projects.find((p) => p.id === id);
