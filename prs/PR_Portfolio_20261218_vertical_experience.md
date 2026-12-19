# ✨ feat(ui): consolidar el portfolio en una experiencia vertical

**Base:** `master` · **Rama:** `feat/vertical-portfolio-experience`

## Qué se cambió

- `src/app/page.tsx` y `src/components/sections/`: Inicio reúne identidad, proyectos, perfil, trayectoria, habilidades, Engineering Trace y contacto en una lectura continua. Hero editorial, jerarquía de proyectos conservada y franjas de fondo, con cierre más oscuro en ambos temas.
- Nuevas secciones reutilizan el contenido actual de perfil/experiencia, habilidades y contacto; se eliminan repeticiones y páginas editoriales reemplazadas. No se cambian las métricas ni el contenido de los casos de estudio.
- `src/components/layout/`, `src/components/shared/theme-toggle.tsx`, `src/app/globals.css`: navegación por anclas con sección activa, menú móvil con teclado y sin JS, foco y offsets, contacto y footer unificados. Se mantienen tipografías, accent verde, temas y lenguaje de cards.
- Engineering Trace conserva el motor y la versión estática; se incorpora un enlace para continuar a Contacto.
- `next.config.ts`, `src/app/sitemap.ts`, enlaces de retorno y configuración: cinco rutas históricas redirigen con 308 a sus secciones de Inicio; los detalles individuales de proyectos y el CV siguen accesibles.
- `tests/`: actualización acotada de los contratos afectados por las rutas y composición de Inicio.
- `README.md`, `docs/PROJECT_CONSTITUTION.md`, `specs/features/048-vertical-portfolio-experience/` y este PR: documentación alineada con la nueva estructura.

## Validación local

- [x] Lint, TypeScript y build de producción.
- [x] Tests de contratos: 53/54; única falla preexistente de texto fiscal (master: 50/51).
- [x] Chromium: 320–1440 px, ambos temas; detalles de proyectos, anclas, redirecciones, sitemap y descarga de CV.
- [x] Teclado, menú móvil, foco, movimiento reducido y alternativa estática del Trace.
- [x] axe-core: 0 infracciones detectadas en seis escenarios de Inicio.
- [x] Comparación exploratoria local de LCP, CLS, JS y CSS documentada en `verification.md`.
- [ ] Aprobación visual del autor en preview.

## Fuera de alcance

- Cambios de identidad, contenido de repos externos, nuevas dependencias o rediseño del motor de Trace.
- Auditoría integral de tests, certificación de accesibilidad y rendimiento de campo.

## Commits incluidos

- `feat(ui): consolidate portfolio into vertical experience`
- `docs: record vertical portfolio verification`
