# ✨ feat(ui): consolidar el portfolio en una experiencia vertical

**Base:** `master` · **Rama:** `feat/vertical-portfolio-experience`

## Qué se cambió

- Inicio vertical: identidad, proyectos, perfil, experiencia, habilidades, Engineering Trace y contacto. Migrar SAP como caso destacado; Android como evidencia complementaria.
- Header flotante, navegación por anclas y menú móvil accesible. Se conservan las rutas de cada proyecto y se redirigen las cinco rutas anteriores (308).
- Franjas de fondo, cierre oscuro en ambos temas, hover sutil en tecnologías y tres canales de contacto con la misma jerarquía.
- CV actualizado, disponible desde el header, Hero y footer. Las URLs anteriores siguen funcionando.
- Portadas adaptadas al tamaño visible y optimización del Trace fuera de pantalla.
- Playwright y axe-core para cubrir navegación, accesibilidad y comportamiento sobre el build de producción. Documentación y contratos actualizados.

## Rendimiento

- Portada de Viaje Rentable AR: 36,1 % menos transferencia a 1089 px (640 → 480 px).
- Trace fuera del viewport: 8 → 0 lecturas de geometría durante el scroll de prueba.

## Validación

- Lint, TypeScript y build: OK.
- Tests: 51/51 contratos y 10/10 E2E.
- Accesibilidad: 0 infracciones detectadas por axe-core en cuatro escenarios (mobile/desktop, claro/oscuro).
- CV: PDF vigente de dos páginas, tres enlaces de descarga y dos redirecciones 308 verificados.
- Diseño responsive y ambos temas revisados.

## Commits incluidos

[Ver historial de commits del PR #40](https://github.com/Zibete/Portfolio/pull/40/commits).
