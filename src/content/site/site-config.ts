import type { SiteConfig } from "@/types/site";
import { migrarSapImpact } from "./migrar-sap-impact.ts";

const cvFilePath = "/files/CV_PERALTA_MATIAS_2026.pdf";

export const siteConfig: SiteConfig = {
  name: "Matías Peralta",
  locale: "es-AR",
  language: "es",
  description:
    "Portfolio de Matías Peralta: automatización de procesos, desarrollo de software e integraciones empresariales con Python, Excel/VBA e IA asistiendo ingeniería.",
  assets: {
    profileImagePath: "/images/profile/matias-peralta-2026-profile.webp",
    profileImageAlt: "Retrato profesional de Matías Peralta",
    ogImagePath: "/og/preview.png",
    ogImageAlt: "Preview del portfolio de Matías Peralta",
    cvFilePath,
  },
  primaryAudience: "Equipos de ingeniería, automatización y transformación digital",
  targetRoles: ["Automation Developer", "Software Developer", "Solutions Engineer"],
  messageBalance: "Evidencia técnica conectada a problemas de negocio",
  defaultTheme: "dark",
  navItems: [
    { href: "/", label: "Inicio" },
    { href: "/about", label: "Sobre mí" },
    { href: "/projects", label: "Proyectos" },
    { href: "/experience", label: "Experiencia" },
    { href: "/skills", label: "Habilidades" },
    { href: "/contact", label: "Contacto" },
    { href: cvFilePath, label: "Descargar CV", download: true },
  ],
  hero: {
    statusBadge:
      "Abierto a oportunidades en automatización e integraciones",
    eyebrow: "Finance Automation & Software Developer",
    title:
      "Convierto procesos financieros y operativos en herramientas de software y automatización.",
    description:
      "Desarrollo soluciones de software, automatización e integración de sistemas para resolver problemas financieros y operativos. Utilizo herramientas de IA y agentes de código como parte de un proceso de ingeniería guiado por requisitos, decisiones técnicas y validación.",
    primaryCta: {
      href: "/projects",
      label: "Ver proyectos",
    },
    secondaryCta: {
      href: cvFilePath,
      label: "Descargar CV",
      download: true,
    },
    impactStatement:
      "Del problema operativo al código: automatización, integraciones y controles verificables.",
  },
  engineeringTrace: {
    eyebrow: "Engineering trace / proceso",
    title: "Decisiones de ingeniería, con fuentes.",
    description:
      "A lo largo de mis proyectos fui incorporando prácticas que hoy guían mi forma de desarrollar: entender el problema, definir el alcance, apoyarme en IA, implementar y validar resultados.",
    stages: [
      {
        id: "discovery",
        label: "Discovery",
        title: "Entender antes de construir",
        description:
          "Reconocer qué necesita el usuario, qué puede fallar y qué decisiones deben mantenerse bajo control humano.",
        outcome: "Resultado: límites y necesidades definidos",
        artifact: {
          file: "docs/CASE_STUDY.md",
          origin: "Migrar SAP",
          href: "https://github.com/Zibete/Migrar-SAP-Portfolio/blob/main/docs/CASE_STUDY.md",
          lines: [
            "Problema: validar facturas sin repetir controles",
            "Proceso: extraer, verificar, clasificar y registrar estados",
            "Límite: las integraciones reales requieren entorno privado",
          ],
        },
      },
      {
        id: "specification",
        label: "Specification",
        title: "Convertir contexto en contratos",
        description:
          "Separar objetivos, restricciones y criterios de aceptación antes de modificar el software.",
        outcome: "Resultado: alcance comprobable",
        artifact: {
          file: "docs/adr/0001-module-boundaries.md",
          origin: "ZIBE",
          href: "https://github.com/Zibete/Zibe/blob/main/docs/adr/0001-module-boundaries.md",
          lines: [
            "domain: modelos y contratos sin Firebase ni Android",
            "data: implementaciones de los repositorios",
            "app: integración Hilt e interfaz Android",
          ],
        },
      },
      {
        id: "ai-assisted-engineering",
        label: "AI-assisted",
        title: "Asistencia de IA con verificación humana",
        description:
          "Utilizo modelos para explorar soluciones y revisar cambios. El PR enlazado demuestra el código, la corrección y el build; por sí solo no registra las interacciones con los modelos.",
        outcome: "Evidencia: error de tipos corregido y build validado",
        artifact: {
          file: "PR #29 · Engineering Trace",
          origin: "Portfolio",
          href: "https://github.com/Zibete/Portfolio/pull/29",
          lines: [
            "Cambio: recorrido de ingeniería en cinco etapas",
            "Fallo: ref de article tipado como HTMLDivElement",
            "Corrección: HTMLElement; Vercel SUCCESS",
          ],
        },
      },
      {
        id: "implementation",
        label: "Implementation",
        title: "Separar reglas e integraciones",
        description:
          "Aislar lógica determinística de dependencias externas para construir soluciones que puedan revisarse y mantenerse.",
        outcome: "Resultado: separación modular documentada",
        artifact: {
          file: "docs/MANIFEST.md",
          origin: "Migrar SAP",
          href: "https://github.com/Zibete/Migrar-SAP-Portfolio/blob/main/docs/MANIFEST.md",
          lines: [
            "core/: reglas independientes de Excel y SAP",
            "integrations/: adaptadores con efectos externos",
            "excel/ y validation/: orquestación y controles",
          ],
        },
      },
      {
        id: "validation",
        label: "Validation",
        title: "Demostrar lo que funciona",
        description:
          "Conectar requisitos con pruebas y explicitar qué se puede reproducir públicamente y qué depende de un entorno privado.",
        outcome: "Resultado: evidencia y límites explícitos",
        artifact: {
          file: "docs/TESTING.md",
          origin: "Migrar SAP",
          href: "https://github.com/Zibete/Migrar-SAP-Portfolio/blob/main/docs/TESTING.md",
          lines: [
            "Pruebas del núcleo VBA",
            "Runner con Excel invisible en Windows",
            "Integraciones corporativas fuera de cobertura",
          ],
        },
      },
    ],
  },
  projectEvidence: {
    eyebrow: "Android / Kotlin",
    title: "Desarrollo de aplicaciones",
    cases: [
        {
          id: "migrar-sap",
          label: "Caso principal · automatización",
          title: "Migrar SAP",
          summary:
            "Reglas VBA independientes de SAP y un runner de pruebas del núcleo ejecutable localmente con Windows y Excel.",
          boundary:
            `Alcance observado: ${migrarSapImpact.observed.share} del volumen mensual SAP FI de PAE / AXION (no porcentaje automatizado); la reducción ${migrarSapImpact.estimated.reduction} de tiempo es estimada. Ninguna cifra surge de las pruebas públicas.`,
          caseHref: "/projects/migrar-sap-portfolio",
          sources: [
            {
              label: "Arquitectura y módulos",
              href: "https://github.com/Zibete/Migrar-SAP-Portfolio/blob/main/docs/PORTFOLIO_OVERVIEW.md",
            },
            {
              label: "Runner y alcance de las pruebas",
              href: "https://github.com/Zibete/Migrar-SAP-Portfolio/blob/main/docs/TESTING.md",
            },
          ],
        },
        {
          id: "zibe",
          label: "Proyecto personal · mensajería Android",
          title: "ZIBE",
          summary:
            "Aplicación Android de mensajería instantánea con conversaciones individuales y grupales, contenido multimedia, perfiles de usuario y notificaciones en tiempo real.",
          boundary:
            "El workflow comprueba compilación y reglas con configuración ficticia; no acredita uso real de Firebase ni flujos en dispositivos.",
          caseHref: "/projects/zibe",
          sources: [
            {
              label: "ADR de límites modulares",
              href: "https://github.com/Zibete/Zibe/blob/main/docs/adr/0001-module-boundaries.md",
            },
            {
              label: "Checker de arquitectura",
              href: "https://github.com/Zibete/Zibe/blob/main/scripts/check_architecture.py",
            },
            {
              label: "Workflow Android CI",
              href: "https://github.com/Zibete/Zibe/blob/main/.github/workflows/android-ci.yml",
            },
          ],
        },
        {
          id: "viaje-rentable-ar",
          label: "Proyecto personal · asistente Android",
          title: "Viaje Rentable AR",
          summary:
            "Asistente Android experimental que analiza solicitudes de viaje mediante OCR local, calcula su rentabilidad estimada y ofrece recomendaciones visuales para ayudar al conductor a decidir.",
          boundary:
            "Alpha experimental: el cálculo tiene pruebas unitarias en el repositorio, pero faltan pruebas prolongadas en dispositivos y validación de precisión OCR en situaciones reales.",
          caseHref: "/projects/viaje-rentable-ar",
          sources: [
            {
              label: "Arquitectura y flujo de datos",
              href: "https://github.com/Zibete/viaje-rentable-ar/blob/main/docs/ARCHITECTURE.md",
            },
            {
              label: "Motor de rentabilidad",
              href: "https://github.com/Zibete/viaje-rentable-ar/blob/main/app/src/main/java/com/zibete/driverassistant/calculator/DriverProfitCalculator.kt",
            },
            {
              label: "Pruebas del cálculo",
              href: "https://github.com/Zibete/viaje-rentable-ar/blob/main/app/src/test/java/com/zibete/driverassistant/calculator/DriverProfitCalculatorTest.kt",
            },
          ],
        },
    ],
  },
  homeComposition: {
    featuredProject: {
      eyebrow: "Caso de automatización",
      primaryActionLabel: "Ver caso completo",
      secondaryAction: {
        href: "/projects",
        label: "Ver proyectos",
      },
    },
  },
};
