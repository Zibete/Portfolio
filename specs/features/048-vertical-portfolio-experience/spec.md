# Feature 048 — Vertical portfolio experience

Consolidar la presentación profesional en Inicio, con navegación por anclas, jerarquía editorial y franjas de fondo de ancho completo. Mantener los casos de estudio individuales y el contenido público sustentado por evidencia.

- Hero abierto con retrato, identidad y CV; proyectos en el orden actual (Migrar SAP, automatización empresarial, aplicaciones Android); jerarquía de cards Bento, portadas y límites de evidencia preservados.
- Sobre mí y Experiencia en una misma franja con anclas independientes, una sola línea de tiempo y sin repetir las métricas del caso principal. Habilidades conserva grupos por uso real, incluido aprendizaje.
- Engineering Trace conserva sus cinco etapas, motor, duración y alternativas estáticas; añadir salida explícita hacia Contacto.
- Contacto y footer más oscuros en ambos temas, contacto directo y CV; sin formulario ni resumen profesional duplicado.
- Header flotante en escritorio, menú móvil accesible por teclado y sin JavaScript, anclas nativas y sección activa con IntersectionObserver, sin manipular el historial durante scroll.
- Redirecciones permanentes de las cinco rutas editoriales/listado a sus anclas; enlaces internos y sitemap coherentes. Detalles, CV y URLs históricos de CV conservados.
- Mantener Manrope, Space Grotesk, signal verde, modo claro, nitidez, spotlight y reveal existentes. No introducir dependencias, contenido privado, nuevas afirmaciones ni modificar el motor del Trace.

## Aceptación

Lint, tipos y build; contratos afectados, navegación profunda/redirecciones, teclado/foco, ambos temas, contraste automatizado y responsive, movimiento reducido y sin JS. Comparar la experiencia con master sin afirmar certificación WCAG ni rendimiento real de usuarios.

## Revisión de rendimiento y testing (18/12/2026)

Tras aprobar la revisión visual, se incorpora una iteración acotada sobre el PR #40 a partir del informe Lighthouse desktop de la preview. Corregir tamaños responsivos de portadas (sin modificar originales ni reducir calidad), evitar frames del Trace cuando su rail está fuera del viewport y comprobar comportamiento real en Chromium. Mantener identidad visual, motor y controles del Trace, fallback estático, SEO y protección de previews.

Corregir contratos editoriales desactualizados y errores reproducibles del registro MDX. Agregar Playwright y axe-core como dependencias exclusivas de desarrollo, sin modificar producción ni crear pipelines nuevos. Validar las rutas, anclas, CV, temas, teclado y tamaños de imagen con el build real. No atribuir las incidencias de extensiones de Chrome a la aplicación ni cambiar polyfills o noindex de preview para forzar un score.
