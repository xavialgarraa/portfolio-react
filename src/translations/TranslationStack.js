const GROUPS = [
  {
    key: "dataCloud",
    items: ["Databricks", "Azure", "Power BI", "SQL"],
  },
  {
    key: "mlCv",
    items: ["Python", "YOLO", "OpenCV", "scikit-learn"],
  },
  {
    key: "dev",
    items: ["React", "Node.js", "JavaScript", "C++", "Java"],
  },
  {
    key: "tools",
    items: ["Git", "DigitalOcean", "PowerShell", "Streamlit", "Claude Code"],
  },
];

export const translationsStack = {
  ca: {
    heading: "Stack",
    highlight: "tècnic",
    description: "Eines i tecnologies amb les que treballo habitualment, agrupades per àrea.",
    groups: GROUPS,
    groupLabels: {
      dataCloud: "Data & Cloud",
      mlCv: "ML / Computer Vision",
      dev: "Desenvolupament",
      tools: "Eines",
    },
  },
  es: {
    heading: "Stack",
    highlight: "técnico",
    description: "Herramientas y tecnologías con las que trabajo habitualmente, agrupadas por área.",
    groups: GROUPS,
    groupLabels: {
      dataCloud: "Data & Cloud",
      mlCv: "ML / Computer Vision",
      dev: "Desarrollo",
      tools: "Herramientas",
    },
  },
  en: {
    heading: "Tech",
    highlight: "stack",
    description: "Tools and technologies I work with regularly, grouped by area.",
    groups: GROUPS,
    groupLabels: {
      dataCloud: "Data & Cloud",
      mlCv: "ML / Computer Vision",
      dev: "Development",
      tools: "Tools",
    },
  },
};
