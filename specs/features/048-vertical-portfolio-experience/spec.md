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

Lint, tipos y build; contratos afectados, navegación profunda/redirecciones, teclado/foco, ambos temas, contraste automatizado y responsive, movimiento reducido y sin JS. Comparar la experiencia con master sin afirmar certificación WCAG ni rendimiento real de usuarios. Auditoría general de tests y rendimiento fuera de alcance.
