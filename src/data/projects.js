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
    id: "sdg-powerbi-dashboards",
    category: "data-cloud",
    featured: true,
    status: "in-progress",
    year: 2026,
    illustration: "dashboard",
    stack: ["Power BI", "DAX", "Power Query (M)", "SQL", "MySQL", "Figma"],
    links: { github: null, demo: null },
    i18n: {
      ca: {
        title: "Quadres de comandament Power BI per a l'administració pública",
        summary:
          "Quadres de comandament de seguiment operatiu per a un organisme públic: del model de dades al disseny final.",
        problem:
          "L'equip feia el seguiment d'activitat amb fulls de càlcul i extraccions manuals: cada mes calia refer-ho tot, les xifres no sempre quadraven entre fonts i no hi havia una vista comuna per a direcció i per a l'equip operatiu.",
        solution:
          "Model estrella a Power BI alimentat des d'una base de dades relacional, mesures DAX per als indicadors (acumulats, comparatives interanuals, % sobre objectiu), paràmetres a Power Query per no tocar res a mà entre entorns, i una capa d'interacció pròpia: marcadors, popups d'ajuda i navegació única.",
        result:
          "Quadres de comandament en ús per l'equip, amb dades que es refresquen soles i xifres validades contra la font abans de publicar. Treball en curs; no es mostren dades reals.",
        process: [
          { title: "Entendre l'indicador", text: "Parlar amb qui el fa servir: què decideix amb aquesta xifra i amb quina periodicitat." },
          { title: "Modelar les dades", text: "Taules de fets i dimensions, relacions netes i claus validades (detecció de duplicats abans que arribin a l'informe)." },
          { title: "Mesures DAX", text: "Indicadors acumulats, mensuals i comparatius, organitzats en carpetes i amb format coherent." },
          { title: "Disseny i interacció", text: "Fons i capçalera a mida, paleta fixa, marcadors per canviar de vista sense pestanyes i popups d'ajuda." },
          { title: "Validar", text: "Revisió de cada xifra contra la font, incloent-hi errates dels documents de referència." },
        ],
      },
      es: {
        title: "Cuadros de mando Power BI para la administración pública",
        summary:
          "Cuadros de mando de seguimiento operativo para un organismo público: del modelo de datos al diseño final.",
        problem:
          "El equipo hacía el seguimiento de actividad con hojas de cálculo y extracciones manuales: cada mes había que rehacerlo todo, las cifras no siempre cuadraban entre fuentes y no existía una vista común para dirección y para el equipo operativo.",
        solution:
          "Modelo en estrella en Power BI alimentado desde una base de datos relacional, medidas DAX para los indicadores (acumulados, comparativas interanuales, % sobre objetivo), parámetros en Power Query para no tocar nada a mano entre entornos, y una capa de interacción propia: marcadores, popups de ayuda y navegación unificada.",
        result:
          "Cuadros de mando en uso por el equipo, con datos que se refrescan solos y cifras validadas contra la fuente antes de publicar. Trabajo en curso; no se muestran datos reales.",
        process: [
          { title: "Entender el indicador", text: "Hablar con quien lo usa: qué decide con esa cifra y con qué periodicidad." },
          { title: "Modelar los datos", text: "Tablas de hechos y dimensiones, relaciones limpias y claves validadas (detección de duplicados antes de que lleguen al informe)." },
          { title: "Medidas DAX", text: "Indicadores acumulados, mensuales y comparativos, organizados en carpetas y con formato coherente." },
          { title: "Diseño e interacción", text: "Fondo y cabecera a medida, paleta fija, marcadores para cambiar de vista sin pestañas y popups de ayuda." },
          { title: "Validar", text: "Revisión de cada cifra contra la fuente, incluidas erratas en los documentos de referencia." },
        ],
      },
      en: {
        title: "Power BI dashboards for a public administration",
        summary:
          "Operational tracking dashboards for a public body: from the data model to the final design.",
        problem:
          "The team tracked activity with spreadsheets and manual extracts: everything was rebuilt every month, figures didn't always match across sources, and there was no shared view for management and the operations team.",
        solution:
          "Star-schema model in Power BI fed from a relational database, DAX measures for the indicators (running totals, year-over-year comparisons, % of target), Power Query parameters so nothing is edited by hand between environments, and a custom interaction layer: bookmarks, help popups and unified navigation.",
        result:
          "Dashboards in use by the team, with data that refreshes on its own and figures checked against the source before publishing. Work in progress; no real data is shown.",
        process: [
          { title: "Understand the indicator", text: "Talk to the people who use it: what do they decide with this number, and how often?" },
          { title: "Model the data", text: "Fact and dimension tables, clean relationships and validated keys (duplicates caught before they reach the report)." },
          { title: "DAX measures", text: "Running, monthly and comparative indicators, organised in folders with consistent formatting." },
          { title: "Design and interaction", text: "Custom background and header, fixed palette, bookmarks to switch views without tabs, and help popups." },
          { title: "Validate", text: "Every figure checked against the source, including typos in the reference documents." },
        ],
      },
    },
  },
  {
    id: "sdg-interactive-maps",
    category: "data-cloud",
    featured: true,
    status: "completed",
    year: 2026,
    illustration: "map",
    stack: ["Power BI", "Deneb", "Vega", "TopoJSON", "DAX", "Excel"],
    links: { github: null, demo: null },
    i18n: {
      ca: {
        title: "Mapes coroplètics interactius a Power BI",
        summary:
          "Mapes per zones que es pinten segons un indicador i filtren la resta de l'informe en fer clic, fets amb Deneb i Vega.",
        problem:
          "El mapa natiu de Power BI no permet dibuixar les divisions territorials pròpies de l'organisme ni controlar escales de color, llegendes o tooltips. Calia veure l'indicador per zona i poder-hi navegar.",
        solution:
          "Geometries en TopoJSON, creuades amb les mesures del model mitjançant una clau comuna, i un visual Deneb (Vega) que pinta cada zona amb una escala de color pròpia. El clic activa el filtratge creuat perquè la resta de visuals s'actualitzin. Documentat en Excel perquè altres companys el puguin reproduir.",
        result:
          "Mapes reutilitzables: per a una zona nova només cal afegir la geometria i la clau. Inclou la guia de configuració (incloent-hi el pas del filtratge creuat, fàcil d'oblidar) per a l'equip.",
        process: [
          { title: "Preparar la geometria", text: "Convertir els límits territorials a TopoJSON lleuger i assignar a cada zona una clau." },
          { title: "Creuar amb les dades", text: "Un lookup dins l'especificació Vega uneix la geometria amb les mesures del model." },
          { title: "Pintar", text: "Escala de color, llegenda i tooltip definits al JSON, versionats com a codi." },
          { title: "Fer-lo interactiu", text: "El clic selecciona la zona si el mark conté la clau original; activar el filtratge creuat a Deneb." },
          { title: "Documentar", text: "Guia en Excel amb pas a pas i errors típics, per reutilitzar-lo." },
        ],
      },
      es: {
        title: "Mapas coropléticos interactivos en Power BI",
        summary:
          "Mapas por zonas que se pintan según un indicador y filtran el resto del informe al hacer clic, hechos con Deneb y Vega.",
        problem:
          "El mapa nativo de Power BI no permite dibujar las divisiones territoriales propias del organismo ni controlar escalas de color, leyendas o tooltips. Hacía falta ver el indicador por zona y poder navegar desde él.",
        solution:
          "Geometrías en TopoJSON cruzadas con las medidas del modelo mediante una clave común, y un visual Deneb (Vega) que pinta cada zona con una escala de color propia. El clic activa el filtrado cruzado para que el resto de visuales se actualice. Documentado en Excel para que otros compañeros puedan reproducirlo.",
        result:
          "Mapas reutilizables: para una zona nueva solo hay que añadir la geometría y la clave. Incluye la guía de configuración (con el paso del filtrado cruzado, fácil de olvidar) para el equipo.",
        process: [
          { title: "Preparar la geometría", text: "Convertir los límites territoriales a TopoJSON ligero y asignar a cada zona una clave." },
          { title: "Cruzar con los datos", text: "Un lookup dentro de la especificación Vega une la geometría con las medidas del modelo." },
          { title: "Pintar", text: "Escala de color, leyenda y tooltip definidos en el JSON, versionados como código." },
          { title: "Hacerlo interactivo", text: "El clic selecciona la zona si el mark contiene la clave original; activar el filtrado cruzado en Deneb." },
          { title: "Documentar", text: "Guía en Excel con paso a paso y errores típicos, para reutilizarlo." },
        ],
      },
      en: {
        title: "Interactive choropleth maps in Power BI",
        summary:
          "Zone maps coloured by an indicator that cross-filter the rest of the report on click, built with Deneb and Vega.",
        problem:
          "Power BI's native map can't draw the organisation's own territorial divisions or control colour scales, legends and tooltips. They needed to see the indicator by zone and navigate from it.",
        solution:
          "TopoJSON geometries joined to the model's measures through a shared key, and a Deneb (Vega) visual that colours each zone with a custom scale. Clicking a zone triggers cross-filtering so the other visuals update. Documented in Excel so teammates can reproduce it.",
        result:
          "Reusable maps: a new zone only needs its geometry and key. Includes the setup guide (including the easy-to-miss cross-filtering step) for the team.",
        process: [
          { title: "Prepare the geometry", text: "Convert territorial boundaries to lightweight TopoJSON and give each zone a key." },
          { title: "Join with the data", text: "A lookup inside the Vega spec joins the geometry with the model's measures." },
          { title: "Paint", text: "Colour scale, legend and tooltip defined in JSON, versioned like code." },
          { title: "Make it interactive", text: "Clicking selects the zone if the mark carries the original key; enable cross-filtering in Deneb." },
          { title: "Document", text: "Excel guide with step-by-step instructions and common errors, for reuse." },
        ],
      },
    },
  },
  {
    id: "sdg-azure-monitoring",
    category: "data-cloud",
    featured: true,
    status: "completed",
    year: 2026,
    illustration: "pipeline",
    stack: ["Python", "Azure Data Factory SDK", "Azure CLI", "Azure ARM", "PowerShell", "Task Scheduler", "openpyxl", "SMTP"],
    links: { github: null, demo: null },
    i18n: {
      ca: {
        title: "Automatització de la monitorització de càrregues a Azure",
        summary:
          "Dos scripts programats que revisen cada matí l'estat de 15 pipelines de Data Factory i de la infraestructura que els sosté, i deixen l'informe a punt.",
        problem:
          "Cada dia algú havia d'entrar a diverses Data Factories, mirar si l'última càrrega havia anat bé, comparar-la amb el que sol trigar, apuntar-ho a l'Excel d'incidències i avisar si fallava. Era una ronda manual repetitiva, fàcil de saltar-se, i la caducitat d'una sessió d'Azure podia deixar-la sense fer sense que ningú ho veiés.",
        solution:
          "Un script llegeix l'última execució de cada pipeline amb l'SDK de Data Factory i la classifica: correcta, correcta però lenta (respecte a la seva durada habitual), error, en curs o sense execució. Les regles depenen del dia: el dilluns cobreix el cap de setmana, i hi ha pipelines mensuals que només es revisen quan toca. Genera les files per a l'Excel d'incidències, un fitxer per dia i un correu de resum amb les incidències destacades. Un segon script revisa la infraestructura: enumera els linked services i comprova per ARM que els servidors SQL i els comptes d'emmagatzematge estiguin actius, amb un codi de colors a l'Excel.",
        result:
          "La revisió passa de ser una ronda per portals a una tasca programada (de dilluns a divendres a les 7:30, i la d'infraestructura els dilluns) que l'equip només ha de llegir. Només llegeix d'Azure: no pot canviar res. Inclou un instal·lador d'un clic perquè un company la posi en marxa sense conèixer Azure, i un mode amb Service Principal perquè no caduqui la sessió.",
        process: [
          { title: "Preparar l'entorn", text: "Un instal·lador (PowerShell + .bat) detecta o instal·la Python, els paquets i Azure CLI, i fa el login; deixa una configuració llesta per omplir." },
          { title: "Llegir les execucions", text: "Amb l'SDK de Data Factory, l'última execució de cada pipeline de la finestra que toca segons el dia de la setmana." },
          { title: "Classificar", text: "OK, OK lent, error, en curs o sense execució, comparant amb la durada habitual calculada de l'historial. Si hi ha un error però després una execució correcta, ho proposa com a repetit." },
          { title: "Informar", text: "Files per a la pestanya d'incidències de l'Excel, un fitxer .tsv/.txt per dia i un correu amb el resum (X correctes, incidències a dalt, llista de la resta) i la ruta del panell detallat." },
          { title: "Revisar la infraestructura", text: "Linked services, bases de dades SQL i comptes d'emmagatzematge verificats per ARM; Excel amb verd, vermell, groc i gris segons l'estat." },
          { title: "Programar i protegir", text: "Tasques programades a Windows, logs que roten sols i autenticació amb Service Principal. Els scripts només tenen permís de lectura." },
        ],
      },
      es: {
        title: "Automatización de la monitorización de cargas en Azure",
        summary:
          "Dos scripts programados que revisan cada mañana el estado de 15 pipelines de Data Factory y de la infraestructura que los sostiene, y dejan el informe listo.",
        problem:
          "Cada día alguien tenía que entrar a varias Data Factories, mirar si la última carga había ido bien, compararla con lo que suele tardar, apuntarlo en el Excel de incidencias y avisar si fallaba. Era una ronda manual repetitiva, fácil de saltarse, y la caducidad de una sesión de Azure podía dejarla sin hacer sin que nadie lo viera.",
        solution:
          "Un script lee la última ejecución de cada pipeline con el SDK de Data Factory y la clasifica: correcta, correcta pero lenta (respecto a su duración habitual), error, en curso o sin ejecución. Las reglas dependen del día: el lunes cubre el fin de semana, y hay pipelines mensuales que solo se revisan cuando toca. Genera las filas para el Excel de incidencias, un fichero por día y un correo de resumen con las incidencias destacadas. Un segundo script revisa la infraestructura: enumera los linked services y comprueba por ARM que los servidores SQL y las cuentas de almacenamiento estén activos, con un código de colores en el Excel.",
        result:
          "La revisión pasa de ser una ronda por portales a una tarea programada (de lunes a viernes a las 7:30, y la de infraestructura los lunes) que el equipo solo tiene que leer. Solo lee de Azure: no puede cambiar nada. Incluye un instalador de un clic para que un compañero la ponga en marcha sin conocer Azure, y un modo con Service Principal para que la sesión no caduque.",
        process: [
          { title: "Preparar el entorno", text: "Un instalador (PowerShell + .bat) detecta o instala Python, los paquetes y Azure CLI, y hace el login; deja una configuración lista para rellenar." },
          { title: "Leer las ejecuciones", text: "Con el SDK de Data Factory, la última ejecución de cada pipeline en la ventana que toca según el día de la semana." },
          { title: "Clasificar", text: "OK, OK lento, error, en curso o sin ejecución, comparando con la duración habitual calculada del histórico. Si hay un error pero después una ejecución correcta, lo propone como repetido." },
          { title: "Informar", text: "Filas para la pestaña de incidencias del Excel, un fichero .tsv/.txt por día y un correo con el resumen (X correctas, incidencias arriba, lista del resto) y la ruta del panel detallado." },
          { title: "Revisar la infraestructura", text: "Linked services, bases de datos SQL y cuentas de almacenamiento verificados por ARM; Excel con verde, rojo, amarillo y gris según el estado." },
          { title: "Programar y proteger", text: "Tareas programadas de Windows, logs que rotan solos y autenticación con Service Principal. Los scripts solo tienen permiso de lectura." },
        ],
      },
      en: {
        title: "Automated monitoring of Azure data loads",
        summary:
          "Two scheduled scripts that check, every morning, the state of 15 Data Factory pipelines and the infrastructure behind them, and leave the report ready.",
        problem:
          "Every day someone had to open several Data Factories, check whether the last load had succeeded, compare it with how long it usually takes, log it in the incidents spreadsheet and raise the alarm if it had failed. It was a repetitive manual round, easy to skip, and an expired Azure session could silently stop it from happening.",
        solution:
          "One script reads the latest run of each pipeline through the Data Factory SDK and classifies it: succeeded, succeeded but slow (versus its usual duration), failed, running or no run. The rules depend on the weekday: Monday covers the weekend, and monthly pipelines are only checked when due. It produces the rows for the incidents spreadsheet, one file per day, and a summary email that highlights the incidents. A second script reviews the infrastructure: it lists the linked services and checks through ARM that SQL servers and storage accounts are up, with a colour code in the spreadsheet.",
        result:
          "The check goes from a tour of portals to a scheduled task (Monday to Friday at 7:30, and the infrastructure one on Mondays) that the team only has to read. It only reads from Azure and can't change anything. Includes a one-click installer so a teammate can set it up without knowing Azure, and a Service Principal mode so the session never expires.",
        process: [
          { title: "Prepare the environment", text: "An installer (PowerShell + .bat) detects or installs Python, the packages and Azure CLI, and logs in; it leaves a config ready to fill in." },
          { title: "Read the runs", text: "Through the Data Factory SDK, the latest run of each pipeline in the window that applies for that weekday." },
          { title: "Classify", text: "OK, slow OK, failed, running or no run, compared with the usual duration computed from history. A failure followed by a successful run is proposed as re-run." },
          { title: "Report", text: "Rows for the spreadsheet's incidents tab, a .tsv/.txt file per day, and an email with the summary (X OK, incidents first, list of the rest) and the path to the detailed panel." },
          { title: "Check infrastructure", text: "Linked services, SQL databases and storage accounts verified through ARM; spreadsheet with green, red, yellow and grey by state." },
          { title: "Schedule and protect", text: "Windows scheduled tasks, self-rotating logs and Service Principal authentication. The scripts only have read permission." },
        ],
      },
    },
  },
  {
    id: "assessoria-vinas-management",
    category: "software",
    featured: true,
    status: "completed",
    year: 2026,
    stack: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "STEL Order API", "OpenAI", "DigitalOcean"],
    links: { github: null, demo: null },
    i18n: {
      ca: {
        title: "Plataforma de gestió interna per a Assessoria Viñas",
        summary:
          "Capa pròpia sobre l'ERP d'una administració de finques: incidències, comunitats, agenda, actes i assistent amb IA.",
        problem:
          "Assessoria Viñas gestiona unes 70 comunitats de propietaris amb STEL Order com a ERP. L'ERP no cobria el dia a dia: seguiment d'incidències per rol, agenda, redacció d'actes de reunions o consultes ràpides. Tot es feia entre correus, papers i memòria.",
        solution:
          "Aplicació web que no substitueix l'ERP sinó que s'hi sincronitza per API (lectura incremental, mai s'esborra res a l'ERP) i hi afegeix una capa local. Control d'accés per rols (admin / empleat), comunitats i incidències amb notes operatives, agenda, generació d'actes en Word a partir de plantilla, resum diari, integració amb Google Drive i Outlook, factures i remeses, i un assistent amb IA que coneix el context de l'empresa.",
        result:
          "En producció des d'agost de 2026, amb l'equip fent-la servir cada dia. És una aplicació privada (només s'hi entra amb inici de sessió), per això no hi ha enllaç públic: les captures en mostren el funcionament. Desplegada en un droplet de DigitalOcean amb domini i SSL propis, amb mode de simulació d'escriptures per provar sense tocar l'ERP real.",
        process: [
          { title: "Sincronitzar", text: "Client tipat per a l'API de STEL Order (autenticació, límit de peticions, reintents, paginació) i sync incremental per data de modificació." },
          { title: "Capa pròpia", text: "PostgreSQL amb Prisma: camps que l'ERP no té (pis, rol, canal, transcripció) i que mai es trepitgen en sincronitzar." },
          { title: "Mòduls de feina", text: "Incidències, agenda, contactes, actes, factures i remeses, cadascun amb la seva API REST." },
          { title: "IA amb límits", text: "Assistent amb context de l'empresa i generació d'actes a partir d'una transcripció; sempre revisable abans d'enviar." },
          { title: "Seguretat", text: "Rols, mode DRY_RUN per defecte per a escriptures cap a l'ERP, secrets fora del repositori." },
        ],
      },
      es: {
        title: "Plataforma de gestión interna para Assessoria Viñas",
        summary:
          "Capa propia sobre el ERP de una administración de fincas: incidencias, comunidades, agenda, actas y asistente con IA.",
        problem:
          "Assessoria Viñas gestiona unas 70 comunidades de propietarios con STEL Order como ERP. El ERP no cubría el día a día: seguimiento de incidencias por rol, agenda, redacción de actas de reuniones o consultas rápidas. Todo se hacía entre correos, papeles y memoria.",
        solution:
          "Aplicación web que no sustituye al ERP sino que se sincroniza con él por API (lectura incremental, nunca se borra nada en el ERP) y añade una capa local. Control de acceso por roles (admin / empleado), comunidades e incidencias con notas operativas, agenda, generación de actas en Word desde plantilla, resumen diario, integración con Google Drive y Outlook, facturas y remesas, y un asistente con IA que conoce el contexto de la empresa.",
        result:
          "En producción desde agosto de 2026, con el equipo usándola cada día. Es una aplicación privada (solo se entra con inicio de sesión), por eso no hay enlace público: las capturas muestran cómo funciona. Desplegada en un droplet de DigitalOcean con dominio y SSL propios, con modo de simulación de escrituras para probar sin tocar el ERP real.",
        process: [
          { title: "Sincronizar", text: "Cliente tipado para la API de STEL Order (autenticación, límite de peticiones, reintentos, paginación) y sync incremental por fecha de modificación." },
          { title: "Capa propia", text: "PostgreSQL con Prisma: campos que el ERP no tiene (piso, rol, canal, transcripción) y que nunca se pisan al sincronizar." },
          { title: "Módulos de trabajo", text: "Incidencias, agenda, contactos, actas, facturas y remesas, cada uno con su API REST." },
          { title: "IA con límites", text: "Asistente con contexto de la empresa y generación de actas desde una transcripción; siempre revisable antes de enviar." },
          { title: "Seguridad", text: "Roles, modo DRY_RUN por defecto para escrituras hacia el ERP, secretos fuera del repositorio." },
        ],
      },
      en: {
        title: "Internal management platform for Assessoria Viñas",
        summary:
          "A custom layer on top of a property-administration firm's ERP: incidents, communities, calendar, meeting minutes and an AI assistant.",
        problem:
          "Assessoria Viñas manages around 70 homeowner associations with STEL Order as their ERP. The ERP didn't cover the daily work: role-based incident tracking, scheduling, writing meeting minutes or quick lookups. It all lived in emails, paper and memory.",
        solution:
          "A web app that doesn't replace the ERP but syncs with it over its API (incremental reads, nothing is ever deleted in the ERP) and adds a local layer. Role-based access (admin / staff), communities and incidents with operational notes, calendar, Word minutes generated from a template, a daily digest, Google Drive and Outlook integration, invoices and direct-debit batches, and an AI assistant that knows the company's context.",
        result:
          "In production since August 2026, used by the team every day. It is a private application (login required), so there is no public link: the screenshots show how it works. Deployed on a DigitalOcean droplet with its own domain and SSL, with a write-simulation mode so features can be tested without touching the real ERP.",
        process: [
          { title: "Sync", text: "Typed client for the STEL Order API (auth, rate limiting, retries, pagination) and incremental sync by modification date." },
          { title: "Own layer", text: "PostgreSQL with Prisma: fields the ERP lacks (unit, role, channel, transcript) that a sync never overwrites." },
          { title: "Work modules", text: "Incidents, calendar, contacts, minutes, invoices and remittances, each with its own REST API." },
          { title: "AI with limits", text: "Assistant with company context and minutes generated from a transcript; always reviewable before sending." },
          { title: "Safety", text: "Roles, DRY_RUN by default for writes to the ERP, secrets kept out of the repository." },
        ],
      },
    },
  },
  {
    id: "victorso-shopify-storefront",
    category: "software",
    featured: true,
    status: "completed",
    year: 2026,
    stack: ["Shopify Hydrogen", "React Router", "TypeScript", "Oxygen", "Cloudflare Workers", "Firebase Auth", "StelOrder API", "Resend"],
    links: { github: null, demo: null, website: "https://www.victorso.es" },
    i18n: {
      ca: {
        title: "Botiga Shopify Hydrogen i connexions amb distribuïdors per a Víctor SO",
        summary:
          "Botiga headless per a un retailer d'equips DJ i àudio professional, amb sincronització automàtica d'estoc amb l'ERP i els proveïdors.",
        problem:
          "La botiga anterior corria en una plataforma antiga sense connexió amb l'ERP (StelOrder): l'estoc i el catàleg es mantenien a mà en dos llocs, i els preus dels distribuïdors canviaven sense que ningú se n'assabentés a temps.",
        solution:
          "Storefront headless amb Shopify Hydrogen desplegat a Oxygen. Un tauler intern (Firebase Auth amb llista blanca) per sincronitzar proveïdors: feed de Walkasse, fitxers FTP de Zentralmedia i Midwich, i espill d'estoc amb StelOrder, creuant sempre per EAN contra tot el catàleg. Tasca nocturna en un Cloudflare Worker (Oxygen no admet cron). Regles de seguretat: l'estoc s'aplica sol, però el preu mai; cada canvi sospitós queda pendent de confirmar i tot es registra a l'historial.",
        result:
          "Botiga en producció a victorso.es amb catàleg migrat i estoc sincronitzat cada nit; els avisos de preu arriben per correu abans que ningú entri al tauler. En procés de trasllat al domini històric per conservar el SEO.",
        process: [
          { title: "Entrada de dades", text: "Connectors per proveïdor: API/feed (Walkasse), FTP (Zentralmedia, Midwich) i ERP (StelOrder)." },
          { title: "Dry-run", text: "Cada sincronització es pot previsualitzar: què canviaria, abans d'aplicar res." },
          { title: "Regles", text: "Estoc automàtic; preu sempre manual; preus fora de rang (menys d'1/3 o més del triple) marcats com a sospitosos." },
          { title: "Automatitzar", text: "Cloudflare Worker cada nit; vigilància de preu amb avís per correu." },
          { title: "Auditar", text: "Historial amb qui o què ha llançat cada sincronització, comptadors i errors." },
        ],
      },
      es: {
        title: "Tienda Shopify Hydrogen y conexiones con distribuidores para Víctor SO",
        summary:
          "Tienda headless para un retailer de equipos DJ y audio profesional, con sincronización automática de stock con el ERP y los proveedores.",
        problem:
          "La tienda anterior corría en una plataforma antigua sin conexión con el ERP (StelOrder): el stock y el catálogo se mantenían a mano en dos sitios, y los precios de los distribuidores cambiaban sin que nadie se enterara a tiempo.",
        solution:
          "Storefront headless con Shopify Hydrogen desplegado en Oxygen. Un panel interno (Firebase Auth con lista blanca) para sincronizar proveedores: feed de Walkasse, ficheros FTP de Zentralmedia y Midwich, y espejo de stock con StelOrder, cruzando siempre por EAN contra todo el catálogo. Tarea nocturna en un Cloudflare Worker (Oxygen no admite cron). Reglas de seguridad: el stock se aplica solo, pero el precio nunca; cada cambio sospechoso queda pendiente de confirmar y todo se registra en un historial.",
        result:
          "Tienda en producción en victorso.es con catálogo migrado y stock sincronizado cada noche; los avisos de precio llegan por correo antes de que nadie entre al panel. En proceso de traslado al dominio histórico para conservar el SEO.",
        process: [
          { title: "Entrada de datos", text: "Conectores por proveedor: API/feed (Walkasse), FTP (Zentralmedia, Midwich) y ERP (StelOrder)." },
          { title: "Dry-run", text: "Cada sincronización se puede previsualizar: qué cambiaría, antes de aplicar nada." },
          { title: "Reglas", text: "Stock automático; precio siempre manual; precios fuera de rango (menos de 1/3 o más del triple) marcados como sospechosos." },
          { title: "Automatizar", text: "Cloudflare Worker cada noche; vigilancia de precio con aviso por correo." },
          { title: "Auditar", text: "Historial con quién o qué lanzó cada sincronización, contadores y errores." },
        ],
      },
      en: {
        title: "Shopify Hydrogen storefront and distributor integrations for Víctor SO",
        summary:
          "Headless store for a DJ and pro-audio retailer, with automatic stock sync against their ERP and suppliers.",
        problem:
          "The previous store ran on an old platform with no link to the ERP (StelOrder): stock and catalogue were maintained by hand in two places, and distributor prices changed without anyone noticing in time.",
        solution:
          "Headless storefront on Shopify Hydrogen, deployed to Oxygen. An internal admin (Firebase Auth with an allow-list) to sync suppliers: Walkasse feed, Zentralmedia and Midwich FTP files, and stock mirroring with StelOrder, always matching by EAN against the whole catalogue. A nightly job in a Cloudflare Worker (Oxygen has no cron). Safety rules: stock applies automatically but price never does; suspicious changes wait for confirmation and everything is logged. Moderated product reviews.",
        result:
          "Store live at victorso.es with the catalogue migrated and stock synced every night; price alerts reach the team by email before anyone opens the admin. Being moved to the brand's historic domain to preserve SEO.",
        process: [
          { title: "Data in", text: "One connector per supplier: API/feed (Walkasse), FTP (Zentralmedia, Midwich) and ERP (StelOrder)." },
          { title: "Dry-run", text: "Every sync can be previewed: what would change, before anything is applied." },
          { title: "Rules", text: "Stock automatic; price always manual; prices outside range (below 1/3 or above 3x) flagged as suspicious." },
          { title: "Automate", text: "Cloudflare Worker every night; price watch with email alerts." },
          { title: "Audit", text: "History of who or what triggered each sync, counters and errors." },
        ],
      },
    },
  },
  {
    id: "el-palco-ppv",
    category: "software",
    featured: true,
    status: "in-progress",
    year: 2026,
    stack: ["Next.js", "TypeScript", "Stripe", "Supabase", "Cloudflare Stream", "Vercel", "OBS"],
    links: { github: null, demo: null, website: "https://palcovip.tv" },
    i18n: {
      ca: {
        title: "El Palco: plataforma pay-per-view per a esdeveniments en directe",
        summary:
          "Plataforma per vendre entrades i emetre en directe vellades de boxa i esports de contacte, amb xat en temps real.",
        problem:
          "Els esdeveniments esportius locals no tenen una manera senzilla de cobrar l'emissió: o es regala per xarxes, o cal pagar plataformes que no estan pensades per a ells.",
        solution:
          "Web pròpia on l'espectador compra una entrada amb Stripe, entra a la sala de l'esdeveniment i veu el directe (Cloudflare Stream, HLS amb URLs signades) amb xat en temps real sobre Supabase. Panell d'administració per crear esdeveniments i guies d'emissió amb OBS i grafismes que ja venia fent a la retransmissió esportiva.",
        result:
          "Web activa a palcovip.tv; projecte ambiciós en fase inicial. L'objectiu és connectar la producció d'esdeveniments amb un cobrament directe i controlat.",
        process: [
          { title: "Comprar", text: "Pagament amb Stripe; el webhook registra l'entrada." },
          { title: "Accedir", text: "Només amb entrada vàlida: sessió anònima autoritzada pel servidor." },
          { title: "Veure", text: "Directe amb URLs signades; xat privat per esdeveniment." },
          { title: "Emetre", text: "OBS cap a Cloudflare Stream, amb grafismes en temps real." },
        ],
      },
      es: {
        title: "El Palco: plataforma pay-per-view para eventos en directo",
        summary:
          "Plataforma para vender entradas y emitir en directo veladas de boxeo y deportes de contacto, con chat en tiempo real.",
        problem:
          "Los eventos deportivos locales no tienen una forma sencilla de cobrar la emisión: o se regala por redes, o hay que pagar plataformas que no están pensadas para ellos.",
        solution:
          "Web propia donde el espectador compra una entrada con Stripe, entra a la sala del evento y ve el directo (Cloudflare Stream, HLS con URLs firmadas) con chat en tiempo real sobre Supabase. Panel de administración para crear eventos y guías de emisión con OBS y grafismos, que ya venía haciendo en la retransmisión deportiva.",
        result:
          "Web activa en palcovip.tv; proyecto ambicioso en fase inicial. El objetivo es conectar la producción de eventos con un cobro directo y controlado.",
        process: [
          { title: "Comprar", text: "Pago con Stripe; el webhook registra la entrada." },
          { title: "Acceder", text: "Solo con entrada válida: sesión anónima autorizada por el servidor." },
          { title: "Ver", text: "Directo con URLs firmadas; chat privado por evento." },
          { title: "Emitir", text: "OBS hacia Cloudflare Stream, con grafismos en tiempo real." },
        ],
      },
      en: {
        title: "El Palco: pay-per-view platform for live events",
        summary:
          "A platform to sell tickets and stream boxing and combat-sports events live, with real-time chat.",
        problem:
          "Local sports events have no simple way to charge for their broadcast: either it's given away on social media, or they pay for platforms not built for them.",
        solution:
          "Own website where viewers buy a ticket with Stripe, enter the event room and watch the live stream (Cloudflare Stream, HLS with signed URLs) with real-time chat on Supabase. Admin panel to create events, plus OBS broadcast and graphics guides drawn from my live-sports production experience.",
        result:
          "Site live at palcovip.tv; an ambitious project in its early stage. The goal is to connect event production with direct, controlled payment.",
        process: [
          { title: "Buy", text: "Stripe payment; the webhook records the ticket." },
          { title: "Enter", text: "Only with a valid ticket: anonymous session authorised by the server." },
          { title: "Watch", text: "Live stream with signed URLs; private chat per event." },
          { title: "Broadcast", text: "OBS into Cloudflare Stream, with real-time graphics." },
        ],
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
      demo: null,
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
];

export const getProjectById = (id) => projects.find((p) => p.id === id);
