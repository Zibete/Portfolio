# ✨ feat(ui): modernización visual integral del portfolio

**Base:** `master` · **Rama:** `feat/ui-ux-modernization`

**Diseño visual:** aprobado por el autor (18/12/2026).

## Qué se cambió

- Se unificaron superficies, tipografía, CTAs y navegación dark-first con signal verde, conservando las fuentes existentes y el modo claro.
- Home y listado de proyectos: composición modular, Finance Toolkit y Mail Merge en doble ancho, métricas de Migrar SAP destacadas, portadas completas y cards de altura natural.
- Se refinó la lectura en Sobre mí, Experiencia, Habilidades, Contacto, detalles de proyecto y 404; se preservaron textos, orden editorial, evidencias y enlaces.
- Se consolidó el reveal existente (retardos de 90–270 ms), se evitó animación anidada y se corrigieron desbordamientos a 320/375 px. Engineering Trace conserva su motor y tiene alternativa estática sin JavaScript.
- Se alinearon specs y README con el comportamiento real.
- Segunda pasada aprobada: spotlight radial verde que sigue el puntero (sin dependencia ni rerenders), bordes y sombras de cards, header flotante de hasta 1.200 px y selector de tema a la derecha. Grilla de Habilidades equilibrada, elevación de botones y movimiento de iconos con alternativa de movimiento reducido.
- CV original aportado por el autor: `PERALTA_MATIAS_CV.pdf` como única copia pública vigente; las dos rutas anteriores redirigen con 308.
- Cierre: optimización localizada del descubrimiento del retrato de Sobre mí (eager, prioridad alta, ancho declarado de 238 px); sin modificar el diseño aprobado.

## Commits incluidos

- `style(ui): refine shared visual tokens and typography`
- `feat(home): introduce technical bento composition`
- `style(pages): unify portfolio page layouts`
- `fix(a11y): consolidate motion and resolve responsive issues`
- `docs: document ui ux modernization and verification`
- `docs(cv): add updated professional resume` (autor)
- `docs(cv): publish current resume at stable URL`
- `style(ui): restore cursor spotlight and control microinteractions`
- `style(layout): widen navigation and balance skills bento`
- `fix(ui): compact mobile navigation without reordering focus`
- `docs: record approved UI refinements and verification`
- `fix(perf): prioritize about portrait and finalize review`

## Validación

- [x] Lint, TypeScript y build de producción local.
- [x] 140 combinaciones de rutas, anchos y temas; sin overflow ni errores de página.
- [x] axe-core WCAG 2/2.1 A/AA: 56 análisis sin violaciones automáticas (no certificación integral).
- [x] Navegación, foco, CV, portadas, Trace, tema, movimiento reducido y fallback sin JS.
- [x] Comparación de rendimiento local de la primera pasada: CLS 0, sin regresión detectada de LCP o JS/CSS transferido; detalle en `specs/features/047-ui-ux-modernization/verification.md`.
- [x] Segunda pasada: lint, tipos y build; 140 combinaciones, seguimiento real del puntero y nitidez, estados de CTA, foco, entrada táctil, reducción de movimiento, descarga y 308 de las rutas históricas. Ocho análisis axe-core sin violaciones detectadas.
- [x] Diseño visual del preview aprobado por el responsable.
- [x] Cierre: lint, tipos y build; Lighthouse 13.6.0 local sin extensiones, rendimiento móvil 92 → 97, escritorio 100 → 100, accesibilidad 100 → 100 y CLS 0; descubrimiento del LCP móvil aprobado. Una muestra por modo y versión, no medición de producción ni prueba causal de la variación.

La primera pasada registró 50/51 pruebas de contrato; su única falla ya existía en master (46/47), una aserción literal del límite fiscal. No se modificaron ni reejecutaron los tests en las pasadas posteriores.

## Fuera de alcance

Nuevas dependencias, cambios editoriales del sitio o de SEO, portadas, integraciones, auditoría integral de tests, rendimiento y accesibilidad (siguiente PR), repos externos y merge a master.
