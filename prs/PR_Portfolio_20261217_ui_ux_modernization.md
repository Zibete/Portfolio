# ✨ feat(ui): modernización visual integral del portfolio

**Base:** `master` · **Rama:** `feat/ui-ux-modernization`

## Qué se cambió

- Se unificaron superficies, tipografía, CTAs y navegación dark-first con signal verde, conservando las fuentes existentes y el modo claro.
- Home y listado de proyectos: composición modular, Finance Toolkit y Mail Merge en doble ancho, métricas de Migrar SAP destacadas, portadas completas y cards de altura natural.
- Se refinó la lectura en Sobre mí, Experiencia, Habilidades, Contacto, detalles de proyecto y 404; se preservaron textos, orden editorial, evidencias y enlaces.
- Se consolidó el reveal existente (retardos de 90–270 ms), se evitó animación anidada y se corrigieron desbordamientos a 320/375 px. Engineering Trace conserva su motor y tiene alternativa estática sin JavaScript.
- Se alinearon specs y README con el comportamiento real.

## Commits incluidos

- `style(ui): refine shared visual tokens and typography`
- `feat(home): introduce technical bento composition`
- `style(pages): unify portfolio page layouts`
- `fix(a11y): consolidate motion and resolve responsive issues`
- `docs: document ui ux modernization and verification`

## Validación

- [x] Lint, TypeScript y build de producción local.
- [x] 140 combinaciones de rutas, anchos y temas; sin overflow ni errores de página.
- [x] axe-core WCAG 2/2.1 A/AA: 56 análisis sin violaciones automáticas (no certificación integral).
- [x] Navegación, foco, CV, portadas, Trace, tema, movimiento reducido y fallback sin JS.
- [x] Comparación de rendimiento local: CLS 0, sin regresión detectada de LCP o JS/CSS transferido; detalle en `specs/features/047-ui-ux-modernization/verification.md`.
- [ ] Pruebas de contrato: 50/51; la única falla ya existe en master (46/47), aserción literal del límite fiscal. Pendiente de definición del responsable; no se alteró el contrato fiscal.
- [ ] Validación visual del preview por el responsable.

## Fuera de alcance

Nuevas dependencias, cambios editoriales o de SEO, CV, portadas, integraciones, repos externos y merge a master.
