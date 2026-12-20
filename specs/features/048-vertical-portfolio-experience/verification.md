# Verification

Base: master `624b863` (PR #39).

## Validaciones locales iniciales (18/12/2026)

- `npm ci --offline`, `npm run lint`, `npx tsc --noEmit` y `npm run build`: correctos.
- `node --test tests/*.test.mjs`: 53/54. En master: 50/51. Se conserva la única falla preexistente (aserción literal del contenido fiscal: «no se identifica al proveedor» frente al texto «ni se identifica al proveedor»); no se amplía la auditoría de tests fuera de alcance.
- Chromium sobre build de producción: Inicio en 320, 375, 768, 1024 y 1440 px, temas claro y oscuro; sin desbordamientos ni errores de página. Siete detalles de proyecto probados en ambos temas a 375 px.
- Cinco redirecciones 308, fragmentos y sitemap coherentes; retorno desde detalle, descarga CV y navegación con teclado verificados.
- Menú móvil nativo: abrir, cerrar, Escape, retorno del foco, salto a sección. Escritorio: sección activa, foco visible y compensación del header.
- Trace: interacción en escritorio, salida hacia Contacto, alternativa estática sin JavaScript; movimiento reducido.
- axe-core en Inicio: 0 infracciones detectadas en seis escenarios (375/1440 px en ambos temas con movimiento reducido; 1440 px en ambos temas con Trace animado). No equivale a certificación WCAG.
- Revisión visual de Hero, proyectos, perfil, experiencia, habilidades y cierre oscuro en ambos temas.

## Comparación orientativa de rendimiento local

Chromium y build de producción, tres repeticiones alternadas por versión y ancho, caché fría de navegador, servidor local. CPU 4x a 375 px, sin throttling de CPU a 1440 px. Medianas:

| Ancho | LCP master | LCP vertical | CLS master | CLS vertical |
| --- | ---: | ---: | ---: | ---: |
| 375 px | 460 ms | 352 ms | 0 | 0 |
| 1440 px | 164 ms | 184 ms | 0 | 0 |

CLS máximo de la feature: 0,0021. JS transferido: 159.557 → 160.243 bytes; CSS: 14.458 → 15.062 bytes. Medición local exploratoria sin red real ni INP; no permite inferir métricas de campo ni garantizar una mejora de LCP.

## Revisión posterior a la aprobación visual (18/12/2026)

### Informe de referencia

Lighthouse 13.6, navegación desktop al fragmento `#experience` de la preview. Performance 74, accesibilidad 92, buenas prácticas 100, SEO 69; FCP/LCP 0,483 s, CLS 0, TBT 736,5 ms. La auditoría advierte expresamente la presencia de extensiones. Un script de extensión consumió ~1.004 ms en arranque; los hallazgos de nombre accesible y tabindex provienen del sidebar inyectado por una extensión. La mayor parte del JS sin usar y los CSS/JS no minimizados corresponden a extensiones. El noindex y el script de feedback/caché pertenecen a la preview de Vercel.

No se modifican esos elementos externos ni se eliminan polyfills de Next para mejorar el score. El informe estima 12.465 bytes de ahorro en la portada de Viaje Rentable AR y no estima ahorro de LCP por el CSS bloqueante.

### Rendimiento verificado

Chromium limpio 158, build servido localmente, contextos nuevos y mismo ancho/DPR; imagen de Viaje Rentable AR, bytes transferidos incluidos encabezados. Se conserva la resolución de la imagen original, formato, calidad 75 y carga lazy; se ajustan los hints sizes y las variantes intermedias de Next.

| Viewport / DPR | Ancho de imagen visible | Variante antes → después | Transferencia antes → después |
| --- | ---: | ---: | ---: |
| 1089 / 1 | 450,5 px | 640 → 480 px | 25.908 → 16.544 bytes (−36,1 %) |
| 1440 / 1 | 482 px | 640 → 512 px | 25.908 → 18.638 bytes (−28,1 %) |
| 375 / 2 | 283 px | 640 → 576 px | 25.908 → 21.658 bytes (−16,4 %) |

Durante ocho movimientos de scroll en los primeros 850 px (lejos del Trace), las lecturas de su geometría pasaron de 8 a 0 en ambos anchos de escritorio. Mobile ya tenía 0. La observación de visibilidad conserva el motor, duración, navegación y fallback si IntersectionObserver no está disponible; el flujo de etapas quedó cubierto en E2E.

Esta comparación mide recursos y lecturas concretas, no TBT/LCP/INP de campo ni una nueva puntuación Lighthouse. No se realizó una nueva medición Lighthouse comparable.

### Testing final

- `npm test`: 51/51. Se eliminan comprobaciones de composición redundantes o basadas exclusivamente en texto de implementación reemplazadas por pruebas reales; la aserción fiscal ahora comprueba ambas negaciones válidas y ausencia de marca. Registro MDX: propiedades heredadas e inexistentes devuelven null, rutas 404.
- `npm run lint`, TypeScript comprobado por el build de producción y `npm run test:e2e`: correctos.
- 9/9 escenarios Playwright en Chromium (7 de comportamiento y 2 de accesibilidad); axe-core sin infracciones detectadas para las reglas WCAG 2.0/2.1 A/AA automatizables de Inicio en cuatro combinaciones (375/1440, claro/oscuro, movimiento reducido).
- Navegación profunda y activa, las siete rutas de detalle, cinco redirecciones, sitemap, cuatro slugs inválidos, descarga y dos rutas históricas del CV, teclado, temas, variante de imagen, Trace fuera y dentro de pantalla, alternativa estática y sin JavaScript.
- La suite E2E tiene dependencias solo de desarrollo y arranca el servidor de producción. No se añade pipeline de CI ni se versionan resultados, trazas o binarios.
- El ejecutor requirió habilitar certificados TLS del sistema para descargar las fuentes de Next y usar un Chromium local 158 mediante `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` porque la descarga estándar del navegador Playwright estaba restringida. No se cambia configuración de producción.

## Pulido visual final (20/12/2026)

- `npm test`: 51/51; `npm run lint` y `npm run test:e2e` (incluye build y TypeScript): correctos; 10/10 escenarios E2E.
- Validación del comportamiento: navegación activa y foco sin subrayado, enlaces textuales conservados, hover de etiquetas sin acción ni movimiento, transición desactivada con movimiento reducido, contraste de franjas en ambos temas, tres enlaces de contacto y descarga desde el footer.
- axe-core: 0 infracciones de las reglas WCAG A/AA automatizables de Inicio en las cuatro combinaciones verificadas (375/1440 px y ambos temas).
- Revisión manual Chromium local 158: cierre en 320, 375 y 1440 px, ambos temas, sin desbordamiento horizontal. Las tres filas tienen ~80 px de alto a 375/1440 px; el correo se adapta a una línea adicional a 320 px.
- Contraste medido de la etiqueta VBA en hover, texto contra fondo: 13,78:1 en oscuro y 5,54:1 en claro; ambos por encima de 4,5:1. No equivale a certificación WCAG.
- Sin dependencias nuevas ni cambios del motor Trace, artefactos o contenido de casos.

## Cierre aprobado (20/12/2026)

- El autor aprueba el diseño y pide atenuar el hover de las etiquetas tecnológicas. Se mantiene su carácter no accionable, sin movimiento: borde al 35 % de signal, fondo al 4 % y texto foreground. No se modifica el hover de las cards de proyectos.
- Revisión manual del hover en Chromium 158 sobre el build de producción: borde sutil en ambos temas, sin desplazamiento ni desenfoque; contraste de texto de VBA en hover **17,26:1 oscuro / 11,37:1 claro** (mínimo automatizado: 4,5:1).
- Contratos de comportamiento: validan colores renderizados y restauración al salir del hover, contraste, navegación y enlaces reales de los tres canales de contacto. Sin nuevos tests redundantes, skips, dependencias ni binarios.
- Validación de cierre: lint, build de producción (incluye TypeScript), 51/51 contratos y 10/10 escenarios E2E; axe-core sin infracciones detectadas en las cuatro combinaciones automatizadas.
- La documentación vigente coincide con rutas, contacto, CV y ausencia de backend. Los documentos fundacionales históricos quedan identificados como tales, sin reescribir el historial de features.

## CV actualizado (20/12/2026)

- PDF del commit `c1b1fdf`: dos páginas A4, renderizado correcto; el nombre y la ruta no cambian.
- Build local: tres enlaces de descarga, ruta estable HTTP 200 con bytes idénticos al PDF versionado y ambas rutas históricas HTTP 308 hacia el PDF vigente.

La auditoría WCAG manual completa y las métricas de campo quedan fuera de alcance.
