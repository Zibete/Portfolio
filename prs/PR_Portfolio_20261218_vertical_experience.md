# ✨ feat(ui): consolidar el portfolio en una experiencia vertical

**Base:** `master` · **Rama:** `feat/vertical-portfolio-experience`

## Narrativa

El portfolio pasa de páginas dispersas a una experiencia vertical centrada en evidencia: identidad y CV → caso principal de cuentas a pagar → automatización e integraciones empresariales → Android → trayectoria y habilidades → prácticas de ingeniería con fuentes → contacto directo. Se conserva el posicionamiento profesional, la identidad dark-first y los casos de estudio individuales.

## Qué se cambió

- `src/app/page.tsx` y `src/components/sections/`: Inicio reúne identidad, proyectos, perfil, trayectoria, habilidades, Engineering Trace y contacto en una lectura continua. Hero editorial, jerarquía de proyectos conservada y franjas de fondo, con cierre más oscuro en ambos temas.
- Nuevas secciones reutilizan el contenido actual de perfil/experiencia, habilidades y contacto; se eliminan repeticiones y páginas editoriales reemplazadas. No se cambian las métricas ni el contenido de los casos de estudio.
- `src/components/layout/`, `src/components/shared/theme-toggle.tsx`, `src/app/globals.css`: navegación por anclas con sección activa, menú móvil con teclado y sin JS, foco y offsets, contacto y footer unificados. Se mantienen tipografías, accent verde, temas y lenguaje de cards.
- Engineering Trace conserva el motor y la versión estática; se incorpora un enlace para continuar a Contacto.
- `next.config.ts`, `src/app/sitemap.ts`, enlaces de retorno y configuración: cinco rutas históricas redirigen con 308 a sus secciones de Inicio; los detalles individuales de proyectos y el CV siguen accesibles.
- `next.config.ts` y portadas: variantes de 480, 512 y 576 px y sizes ajustados a las dimensiones de las cards. Calidad, carga lazy y originales preservados.
- `engineering-trace.tsx`: evita programar frames y medir el rail mientras está fuera del viewport; mantiene interacción, animación y fallback.
- `src/content/projects/registry.ts`: el registro comprueba propiedades propias y rechaza slugs heredados.
- `tests/`, `playwright.config.ts`, `package.json`, `package-lock.json`, `.gitignore`: depuración de contratos duplicados o desactualizados, test fiscal corregido sin cambiar copy, E2E con Playwright y axe-core (solo dev), scripts reproducibles e informes ignorados.
- `src/app/globals.css`, `button.tsx` y `tag-chip.tsx`: pulido final aprobado. Sin subrayados en botones/navegación, chips con hover sutil (texto neutro, borde verde atenuado y fondo apenas teñido), no accionable, franja alternativa del Trace y foco conservado.
- `contact-section.tsx`, `site-footer.tsx` y `profile-content.ts`: los tres canales comparten jerarquía; se retira la CTA duplicada y se traslada la descarga al footer como enlace secundario.
- `README.md`, `docs/PROJECT_CONSTITUTION.md`, `specs/features/048-vertical-portfolio-experience/` y este PR: documentación alineada con la nueva estructura; specs fundacionales de rutas y datos reconciliadas y notas históricas identificadas.

## Validación local

- [x] Lint, TypeScript y build de producción.
- [x] Tests de contratos y contenido: 51/51; E2E: 10/10. Se corrige la falla fiscal preexistente y se sustituye parte de las aserciones de código fuente por comprobaciones de comportamiento.
- [x] Chromium: 320–1440 px, ambos temas; detalles de proyectos, anclas, redirecciones, sitemap y descarga de CV.
- [x] Teclado, menú móvil, foco, movimiento reducido y alternativa estática del Trace.
- [x] axe-core: 0 infracciones detectadas en la revisión inicial de seis escenarios y en los cuatro escenarios automatizados finales de Inicio.
- [x] Comparación exploratoria inicial de LCP/CLS y peso de JS/CSS; revisión posterior de Lighthouse y mediciones locales de imágenes/Trace documentadas en `verification.md`.
- [x] Aprobación visual inicial del autor y cuatro ajustes finales acordados.
- [x] Pulido final probado a 320, 375 y 1440 px en ambos temas, sin desbordamiento; hover y foco, descarga del footer y contraste del texto de chips en el hover definitivo: 17,26:1 oscuro / 11,37:1 claro (mínimo automatizado 4,5:1).
- [x] Diseño aprobado por el autor; auditoría final de documentación y tests, incluidos destinos de contacto y restauración del hover.
- [ ] Antes del merge: repetir Lighthouse sin extensiones (no bloquea Ready).

## Rendimiento

El informe Lighthouse de preview obtuvo 74 de rendimiento (LCP 0,48 s, CLS 0, TBT 736,5 ms), con advertencia explícita de extensiones. Se corrigen las oportunidades propias reproducibles: en Chromium limpio la portada observada bajó de 25.908 a 16.544 bytes a 1089 px (−36,1 %), de 640 a 480 px; se elimina el trabajo de medición del Trace en scroll fuera de pantalla (8 → 0 lecturas). No se atribuyen a la app las infracciones de accesibilidad de la extensión, el noindex de preview ni el feedback de Vercel; no se afirma un nuevo score.

## Cómo correr los tests

```bash
npm test
npx playwright install chromium
npm run test:e2e
```

Node 22.18+. E2E construye e inicia el servidor local. No se añade un pipeline de CI; Vercel mantiene el check de despliegue.

## Fuera de alcance

- Cambios de identidad, contenido de repos externos, nuevas dependencias de runtime o rediseño del motor de Trace.
- Reescritura de todos los contratos editoriales, certificación de accesibilidad y métricas de rendimiento de campo.

## Commits incluidos

- `feat(ui): consolidate portfolio into vertical experience`
- `docs: record vertical portfolio verification`
- `perf(ui): right-size project images and suspend offscreen trace frames`
- `test: verify portfolio contracts in a real browser`
- `docs: record performance and browser verification`
- `style(ui): polish navigation chips and contact closing`
- `style(ui): soften technology chip hover`
- `test: align hover and closing checks with final design`
- `docs: reconcile final portfolio verification`
