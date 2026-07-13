// Datos de carta (rating, stats, rareza) idénticos en los 3 idiomas;
// se repiten por idioma para mantener la estructura plana del i18n casero.

const CARD_TFG = {
  rating: 95,
  rarity: "gold",
  position: "CV",
  monogram: "VEO",
  grade: "8.9",
  github: "https://github.com/xavialgarraa/analisis_veocam",
  linkedin:
    "https://www.linkedin.com/in/xavialgarra/overlay/Project/761420320/treasury/?profileId=ACoAAFfxGM8BI3iTt-Fd8_dYPAZQ1vfXUttSjRU",
  year: "2026",
  tags: ["Python", "YOLO", "OpenCV", "scikit-learn", "Streamlit", "LLM", "GLSL"],
};

const CARD_KARAOKE = {
  rating: 82,
  rarity: "silver",
  position: "FS",
  monogram: "KTV",
  github: "https://github.com/xavialgarraa/karaoke-bar",
  live: "http://142.93.172.224/",
  year: "2024",
  tags: ["React", "Node.js", "WebSockets", "JavaScript", "DigitalOcean"],
};

const CARD_RESACA = {
  rating: 75,
  rarity: "bronze",
  position: "MED",
  monogram: "LRD",
  website: "https://laresacadeportiva.com",
  year: "2023",
  tags: ["Directo", "Redacción", "YouTube", "Redes"],
};

const CARD_UPF = {
  rating: 70,
  rarity: "bronze",
  position: "DEV",
  monogram: "UPF",
  github: "https://github.com/xavialgarraa",
  year: "2020-2026",
  tags: ["C++", "Java", "Python", "Algorithms", "OOP"],
};

export const translationsProjects = {
  ca: {
    heading: "Projectes",
    highlight: "destacats",
    description:
      "Cada projecte és una carta de la col·lecció. Clica-la per girar-la i veure la descripció completa i els enllaços.",
    linkGithub: "Codi al GitHub",
    linkDemo: "Veure demostració",
    linkWebsite: "Visitar el web",
    linkLive: "Veure en directe",
    linkLinkedin: "Més info i fotos",
    flipHint: "Clica per girar",
    gradeLabel: "Nota TFG",
    items: [
      {
        ...CARD_TFG,
        cardName: "Anàlisi Tàctica VEO",
        tagline: "IA que converteix vídeo VEO en anàlisi tàctica",
        facts: [{ v: "8.9", l: "Nota" }, { v: "2026", l: "Any" }, { v: "CV·ML", l: "Àrea" }],
        title: "Anàlisi tàctica de futbol amateur des de la càmera VEO",
        subtitle: "Pipeline de visió per computador per a clubs de base",
        description:
          "Pipeline completa de visió per computador que converteix el vídeo de la càmera VEO en anàlisi tàctica real per a clubs de futbol amateur, sense maquinari addicional ni personal tècnic especialitzat.",
        type: "TFG · Computer Vision · Sports Analytics",
      },
      {
        ...CARD_KARAOKE,
        cardName: "Karaoke a Mida",
        tagline: "Karaoke per a un bar real amb cua en temps real",
        facts: [{ v: "24/7", l: "En ús" }, { v: "1", l: "Bar real" }, { v: "2024", l: "Any" }],
        title: "Karaoke Software a mida",
        subtitle: "Sistema de gestió de cua en temps real per a un bar local",
        description:
          "Programari de karaoke fet a mida per a un bar local. Gestió de cua en temps real, cerca per títol i artista i control des del mòbil dels clients. En ús real.",
        type: "Side Project · Client Real · Real-time",
      },
      {
        ...CARD_RESACA,
        cardName: "La Resaca Deportiva",
        tagline: "Programa setmanal d'esport comarcal en directe",
        facts: [{ v: "2023", l: "Des de" }, { v: "Setmanal", l: "Format" }, { v: "Directe", l: "Emissió" }],
        title: "La Resaca Deportiva",
        subtitle: "Programa setmanal d'actualitat esportiva comarcal",
        description:
          "Presentador i redactor d'un programa setmanal sobre l'actualitat esportiva comarcal. Difusió en directe i per xarxes socials.",
        type: "Comunicació esportiva",
        tags: ["Directe", "Redacció", "YouTube", "Xarxes"],
      },
      {
        ...CARD_UPF,
        cardName: "Projectes Universitaris",
        tagline: "Projectes del grau: C++, Java i Python",
        facts: [{ v: "4", l: "Anys" }, { v: "3", l: "Llenguatges" }, { v: "2026", l: "Promoció" }],
        title: "Projectes universitaris a la UPF",
        subtitle: "Grau en Enginyeria Informàtica · UPF Barcelona",
        description:
          "Col·lecció de projectes acadèmics construïts durant el grau en Enginyeria Informàtica a la UPF Barcelona (2022–2026). Cobreix estructures de dades, algorismes, sistemes operatius, gràfics per computador i enginyeria del programari en múltiples llenguatges i paradigmes.",
        type: "Acadèmic · UPF Barcelona",
      },
    ],
  },

  es: {
    heading: "Proyectos",
    highlight: "destacados",
    description:
      "Cada proyecto es una carta de la colección. Haz clic para girarla y ver la descripción completa y los enlaces.",
    linkGithub: "Código en GitHub",
    linkDemo: "Ver demostración",
    linkWebsite: "Visitar la web",
    linkLive: "Ver en vivo",
    linkLinkedin: "Más info y fotos",
    flipHint: "Haz clic para girar",
    gradeLabel: "Nota TFG",
    items: [
      {
        ...CARD_TFG,
        cardName: "Análisis Táctico VEO",
        tagline: "IA que convierte vídeo VEO en análisis táctico",
        facts: [{ v: "8.9", l: "Nota" }, { v: "2026", l: "Año" }, { v: "CV·ML", l: "Área" }],
        title: "Análisis táctico de fútbol amateur desde la cámara VEO",
        subtitle: "Pipeline de visión por computador para clubes de base",
        description:
          "Pipeline completa de visión por computador que convierte el vídeo de la cámara VEO en análisis táctico real para clubes de fútbol amateur, sin hardware adicional ni personal técnico especializado.",
        type: "TFG · Computer Vision · Sports Analytics",
      },
      {
        ...CARD_KARAOKE,
        cardName: "Karaoke a Medida",
        tagline: "Karaoke para un bar real con cola en tiempo real",
        facts: [{ v: "24/7", l: "En uso" }, { v: "1", l: "Bar real" }, { v: "2024", l: "Año" }],
        title: "Karaoke Software a medida",
        subtitle: "Sistema de gestión de cola en tiempo real para bar local",
        description:
          "Software de karaoke construido a medida para un bar local. Gestión de cola en tiempo real, búsqueda por título y artista, y control desde el móvil de los clientes. En uso real.",
        type: "Side Project · Cliente Real · Real-time",
      },
      {
        ...CARD_RESACA,
        cardName: "La Resaca Deportiva",
        tagline: "Programa semanal de deporte comarcal en directo",
        facts: [{ v: "2023", l: "Desde" }, { v: "Semanal", l: "Formato" }, { v: "Directo", l: "Emisión" }],
        title: "La Resaca Deportiva",
        subtitle: "Programa semanal de actualidad deportiva comarcal",
        description:
          "Presentador y redactor de un programa semanal sobre la actualidad deportiva comarcal. Difusión en directo y por redes sociales.",
        type: "Comunicación deportiva",
      },
      {
        ...CARD_UPF,
        cardName: "Proyectos Universitarios",
        tagline: "Proyectos del grado: C++, Java y Python",
        facts: [{ v: "4", l: "Años" }, { v: "3", l: "Lenguajes" }, { v: "2026", l: "Promoción" }],
        title: "Proyectos universitarios en la UPF",
        subtitle: "Grado en Ingeniería Informática · UPF Barcelona",
        description:
          "Colección de proyectos académicos construidos durante el grado en Ingeniería Informática en la UPF Barcelona (2022–2026). Cubre estructuras de datos, algoritmos, sistemas operativos, gráficos por computador e ingeniería del software en múltiples lenguajes y paradigmas.",
        type: "Académico · UPF Barcelona",
      },
    ],
  },

  en: {
    heading: "Featured",
    highlight: "projects",
    description:
      "Every project is a card in the collection. Click one to flip it and see the full description and links.",
    linkGithub: "Code on GitHub",
    linkDemo: "Watch demo",
    linkWebsite: "Visit website",
    linkLive: "View live",
    linkLinkedin: "More info & photos",
    flipHint: "Click to flip",
    gradeLabel: "Thesis grade",
    items: [
      {
        ...CARD_TFG,
        cardName: "VEO Tactical Analysis",
        tagline: "AI that turns VEO footage into tactical analysis",
        facts: [{ v: "8.9", l: "Grade" }, { v: "2026", l: "Year" }, { v: "CV·ML", l: "Field" }],
        title: "Tactical analysis of amateur football from the VEO camera",
        subtitle: "Computer vision pipeline for grassroots clubs",
        description:
          "End-to-end computer vision pipeline that turns raw VEO footage into actionable tactical analysis for amateur football clubs — no extra hardware, no specialist staff required.",
        type: "Thesis · Computer Vision · Sports Analytics",
      },
      {
        ...CARD_KARAOKE,
        cardName: "Custom Karaoke",
        tagline: "Karaoke for a real bar with a real-time queue",
        facts: [{ v: "24/7", l: "In use" }, { v: "1", l: "Real bar" }, { v: "2024", l: "Year" }],
        title: "Custom karaoke software",
        subtitle: "Real-time queue management for a local bar",
        description:
          "Custom-built karaoke software for a local bar. Real-time queue management, search by title and artist, and customer control from their own phone. In active production use.",
        type: "Side Project · Real Client · Real-time",
      },
      {
        ...CARD_RESACA,
        cardName: "La Resaca Deportiva",
        tagline: "Weekly local sports show, broadcast live",
        facts: [{ v: "2023", l: "Since" }, { v: "Weekly", l: "Format" }, { v: "Live", l: "Broadcast" }],
        title: "La Resaca Deportiva",
        subtitle: "Weekly local sports show",
        description:
          "Host and writer of a weekly show covering local sports news. Broadcast live and shared on social media.",
        type: "Sports communication",
        tags: ["Live", "Writing", "YouTube", "Social"],
      },
      {
        ...CARD_UPF,
        cardName: "University Projects",
        tagline: "Degree projects: C++, Java and Python",
        facts: [{ v: "4", l: "Years" }, { v: "3", l: "Languages" }, { v: "2026", l: "Class of" }],
        title: "University projects at UPF",
        subtitle: "Computer Engineering degree · UPF Barcelona",
        description:
          "A collection of academic projects built during the Computer Engineering degree at UPF Barcelona (2022–2026). Covers data structures, algorithms, operating systems, computer graphics and software engineering across multiple languages and paradigms.",
        type: "Academic · UPF Barcelona",
      },
    ],
  },
};
