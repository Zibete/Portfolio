# Portfolio · Matías Peralta

Portfolio técnico desarrollado con Next.js, React y TypeScript. Presenta experiencia en automatización de procesos, integraciones empresariales y desarrollo de software mediante casos documentados y repositorios públicos.

## Stack

- Next.js 16 (App Router), React 19 y TypeScript.
- Tailwind CSS 4, shadcn/ui, Lucide y next-themes.
- MDX y contenido versionado en el repositorio.
- Despliegue en Vercel.

## Arquitectura

| Ruta o módulo | Responsabilidad |
| --- | --- |
| src/app/ | Rutas, layouts y metadata de Next.js. |
| src/components/ | Componentes de presentación, navegación y secciones. |
| src/content/site/ | Configuración y textos compartidos del sitio. |
| src/content/projects/ | Casos de estudio publicados en MDX. |
| src/content/experience/ | Historial profesional estructurado en MDX. |
| src/lib/ | Lectura de contenido y utilidades del sitio. |
| src/types/ | Contratos TypeScript para contenido y configuración. |
| public/ | Imágenes, archivo CV y recursos estáticos. |
| specs/features/ | Especificaciones técnicas por cambio funcional. |

El sitio conserva la mayor parte del renderizado del lado del servidor. Las funcionalidades interactivas se encapsulan en componentes cliente. No requiere backend propio ni CMS.

## Inicio

Inicio presenta un recorrido vertical: perfil y CV → caso principal de cuentas a pagar → automatización e integraciones empresariales → desarrollo Android (ZIBE y Viaje Rentable AR) → Sobre mí y Experiencia → Habilidades → Engineering Trace → Contacto. Las cinco rutas editoriales y de listado anteriores redirigen permanentemente a sus anclas; cada caso de estudio conserva su URL individual. Engineering Trace presenta cinco prácticas sobre fuentes públicas **de distintos proyectos**, sin simular que forman una única ejecución ni que un PR pruebe por sí mismo el uso de modelos de IA. El desplazamiento CSS 3D ocupa un tramo acotado en pantallas desktop con altura suficiente; en mobile, pantallas bajas y movimiento reducido se usan tarjetas estáticas. Los resultados históricos se distinguen de las pruebas reproducibles. Contacto agrupa correo, LinkedIn y GitHub en un cierre oscuro en ambos temas; el CV sigue disponible en el header, Hero y footer.

## Proyectos

- **Migrar SAP:** caso principal de automatización de cuentas a pagar; documentación y núcleo de reglas publicables en un repositorio independiente.
- **ZIBE:** aplicación Android/Kotlin con arquitectura modular.
- **Finance Toolkit y ReportBridge:** casos descriptivos con límites de publicación explícitos; no se distribuyen repositorios o integraciones empresariales privadas.

Las afirmaciones de resultados se distinguen de pruebas reproducibles; no se ejecutan integraciones empresariales desde este portfolio.

## Desarrollo

```bash
npm ci
npm run dev
npm run lint
npm test
npm run build
```

Los contratos de contenido y configuración usan Node (22.18+). Para ejecutar además los flujos reales sobre un build de producción:

```bash
npx playwright install chromium
npm run test:e2e
```

Playwright inicia y cierra su propio servidor local. La suite comprueba navegación, rutas, CV, tema, teclado, Trace, portadas responsivas, alternativa sin JavaScript y reglas WCAG A/AA automatizables con axe-core. El build conserva los requerimientos actuales de fuentes; las pruebas no dependen de repositorios o servicios empresariales.

## Convenciones

- Contenido editorial centralizado en src/content/site/ y casos en MDX.
- Configuración sensible mediante variables de entorno, sin secretos versionados; no se utiliza Supabase.
- Cambios acotados y documentados según AGENTS.md y docs/PROJECT_CONSTITUTION.md.
- Rutas, metadata, CV y contenido público versionados junto al código.
