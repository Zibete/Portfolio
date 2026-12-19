type ContentSection = {
  eyebrow: string;
  title: string;
  description: string;
};

type ContentCard = {
  title: string;
  description: string;
};

type ContentAsideItem = {
  title: string;
  description: string;
};

type ContactMethodId = "email" | "linkedin" | "github";

type ContactMethod = {
  id: ContactMethodId;
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

type SkillGroup = ContentCard & {
  fullWidth?: boolean;
  items: string[];
};

type ProfileContent = {
  about: ContentSection & {
    highlightSection: { description: string };
    highlights: ContentCard[];
    principlesSection: { description: string };
    aside: { items: ContentAsideItem[] };
  };
  experience: ContentSection & { aside: { description: string } };
  skills: ContentSection & {
    groupsSection: { description: string };
    groups: SkillGroup[];
  };
  contact: ContentSection & {
    downloadCtaLabel: string;
    methods: ContactMethod[];
  };
};

const emailAddress = "matiasabelperalta@gmail.com";
const emailHref = `mailto:${emailAddress}`;
const linkedInHref = "https://www.linkedin.com/in/matiasabelperalta/";
const githubHref = "https://github.com/Zibete";

export const profileContent = {
  about: {
    eyebrow: "Sobre mí",
    title: "De las operaciones al desarrollo de automatizaciones.",
    description:
      "Trabajo en Finanzas y desarrollo herramientas para automatizar tareas, integrar información y mejorar controles. Mi experiencia en cuentas a pagar y operaciones me permite entender reglas y excepciones antes de construir una solución técnica.",
    highlightSection: {
      description:
        "Combino relevamiento de procesos, controles y trabajo con usuarios con programación e integraciones. Esa perspectiva me ayuda a priorizar soluciones prácticas y mantenibles.",
    },
    highlights: [
      {
        title: "Automatización financiera",
        description:
          "Experiencia en SAP, facturación, cobranzas, conciliaciones y cuentas a pagar; traducción de tareas repetitivas a flujos programados.",
      },
      {
        title: "Desarrollo e integraciones",
        description:
          "Python, Excel/VBA, automatización web y tratamiento de datos, con atención a excepciones, consistencia y pruebas.",
      },
      {
        title: "Ingeniería y aprendizaje",
        description:
          "Formación en programación, proyectos públicos y uso de IA para apoyar el diseño, la implementación y la revisión técnica.",
      },
    ],
    principlesSection: {
      description:
        "Empiezo por el proceso y sus restricciones. Después implemento y compruebo resultados. Utilizo ChatGPT, Claude y Gemini como asistentes de análisis y desarrollo; las decisiones y verificaciones técnicas siguen bajo mi responsabilidad.",
    },
    aside: {
      items: [
        {
          title: "Ubicación",
          description: "Pilar, Buenos Aires, Argentina",
        },
        {
          title: "Roles objetivo",
          description:
            "Automation Developer, Software Developer y Solutions Engineer",
        },
        {
          title: "Formación",
          description:
            "Tecnicatura Superior en Programación · Teclab · 2022–2024",
        },
      ],
    },
  },
  skills: {
    eyebrow: "Habilidades",
    title: "Software, automatización e integraciones con criterio de negocio.",
    description:
      "Mi experiencia más aplicada está en Python, Excel/VBA y sistemas empresariales. También desarrollo productos propios y uso herramientas de IA para analizar y revisar soluciones. Distingo estas capacidades de las tecnologías que todavía estoy aprendiendo para avanzar hacia FDE.",
    groupsSection: {
      description:
        "Las tecnologías están agrupadas según su uso real: trabajo aplicado, desarrollo complementario y aprendizaje. Una herramienta mencionada no implica dominio experto ni uso en producción.",
    },
    groups: [
      {
        title: "Automatización y desarrollo aplicado",
        fullWidth: true,
        description:
          "Construyo flujos que transforman datos, aplican reglas de negocio y reducen tareas manuales. Excel/VBA funciona como interfaz operativa cuando resulta conveniente; Python concentra procesamiento e integraciones.",
        items: [
          "Python",
          "VBA",
          "Excel",
          "Power Query",
          "Selenium",
          "Google Apps Script",
        ],
      },
      {
        title: "Sistemas empresariales y datos",
        description:
          "Trabajo con información financiera, cruces, validaciones y conexiones entre archivos, herramientas de Google Workspace y sistemas de gestión. Mi fortaleza está en entender qué necesita controlar cada proceso.",
        items: [
          "NetSuite",
          "SAP FI",
          "SAP GUI scripting",
          "Google Sheets",
          "CSV / XLSX",
          "Conciliaciones",
        ],
      },
      {
        title: "Ingeniería, calidad y colaboración",
        description:
          "Organizo soluciones por responsabilidades, versiono cambios, documento decisiones y compruebo resultados. Aplico pruebas funcionales y herramientas de automatización del desarrollo según el proyecto.",
        items: [
          "Git / GitHub",
          "uv",
          "Pruebas funcionales",
          "GitHub Actions",
          "Documentación",
          "Validación de datos",
        ],
      },
      {
        title: "IA asistiendo ingeniería",
        fullWidth: true,
        description:
          "Uso ChatGPT, Claude y Gemini para explorar requisitos, comparar enfoques, desarrollar y revisar código. Verifico salidas, decisiones y comportamiento: esto no equivale a haber desplegado un producto con LLMs.",
        items: [
          "ChatGPT",
          "Claude",
          "Gemini",
          "Especificaciones",
          "Revisión de código",
          "Validación humana",
        ],
      },
      {
        title: "Desarrollo de producto (complementario)",
        description:
          "Proyectos propios en Android y web me permiten trabajar sobre interfaces, estado, arquitectura y mantenimiento. Amplían mi base de software, pero no son el foco principal de mi posicionamiento actual.",
        items: [
          "Kotlin",
          "Jetpack Compose",
          "Firebase",
          "TypeScript",
          "Next.js",
        ],
      },
      {
        title: "En desarrollo hacia FDE",
        description:
          "Son objetivos de aprendizaje y práctica, no competencias expertas acreditadas: fortalecer SQL y diseño de APIs, desplegar soluciones completas e integrar LLMs con pruebas, evaluaciones y manejo de fallos.",
        items: [
          "SQL (básico)",
          "Diseño de APIs (en desarrollo)",
          "Despliegue cloud (objetivo)",
          "LLM APIs (objetivo)",
          "Evaluaciones LLM (objetivo)",
        ],
      },
    ],
  },
  experience: {
    eyebrow: "Experiencia",
    title:
      "Finanzas, automatización y desarrollo aplicado a procesos empresariales.",
    description:
      "Mi recorrido combina análisis financiero, cuentas a pagar, facturación, cobranzas y experiencia operativa. En cada etapa busco entender las reglas del proceso, mejorar controles y aplicar programación donde aporta valor real.",
    aside: {
      description:
        "El corte mensual observado corresponde a PAE / AXION y no mide el porcentaje automatizado. La reducción por comprobante es una estimación para casos comparables, no un benchmark del código público. Estos resultados no pertenecen a Cabify.",
    },
  },
  contact: {
    eyebrow: "Contacto",
    title: "Conversemos.",
    description: "Automatización, software e integraciones empresariales.",
    downloadCtaLabel: "Descargar CV",
    methods: [
      {
        id: "email",
        label: "Email",
        value: emailAddress,
        href: emailHref,
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        value: "matiasabelperalta",
        href: linkedInHref,
        external: true,
      },
      {
        id: "github",
        label: "GitHub",
        value: "Zibete",
        href: githubHref,
        external: true,
      },
    ],
  },
} satisfies ProfileContent;
