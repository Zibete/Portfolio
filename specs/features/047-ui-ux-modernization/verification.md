# Verification

## Línea base

Master `f60b6f2`: lint y build correctos (en este entorno, la variable temporal `NEXT_TURBOPACK_EXPERIMENTAL_USE_SYSTEM_TLS_CERTS=1` permite descargar las fuentes existentes). Pruebas: 46/47. El test «El caso fiscal usa identidad genérica y no identifica al proveedor» exige literalmente “no se identifica al proveedor”; la fuente ya dice “ni se identifica al proveedor”. No se modificó el contenido ni ese test: decisión pendiente del responsable.

## Validación local

- `npm run lint`, `npx tsc --noEmit`, `npm run build`: correctos.
- `node --test tests/*.test.mjs`: 50/51. Única falla: la misma aserción fiscal de master. Se actualizaron únicamente contratos UI que cambiaron de forma intencional y se añadieron cuatro pruebas de diseño y accesibilidad.
- Chromium headless, build de producción local: 14 rutas (Home, cinco páginas internas, siete detalles, 404) × cinco anchos (320, 375, 768, 1024, 1440) × dos temas = 140 combinaciones. 130 respuestas 200 y diez 404 esperadas. Sin overflow horizontal, errores de página, temas incorrectos, títulos H1 duplicados ni cards pendientes con movimiento reducido.
- axe-core: 56 análisis WCAG 2/2.1 A/AA a 375 y 1440 px en ambos temas, sin violaciones automáticas detectadas. No sustituye una auditoría humana completa.
- Navegación por teclado y enlace de salto, borde verde/nitidez en hover, descarga PDF, ampliación de imagen, cambio de tema, navegación interna, etapas del Engineering Trace y cambio a movimiento reducido: verificados en Chromium.
- Sin JavaScript: inspector estático visible a 320 y 1440 px.
- Comparación visual de Home y páginas principales antes/después, modo oscuro; también revisión visual de las vistas móvil y modo claro. Se corrigió overflow del inspector estático y del título de Sobre mí, y se compactó navegación móvil sin ocultar rutas.
- Sin cambios al contenido editorial, portadas, CV, metadata, dependencias ni repos externos. El motor del Trace se conserva; se añadió fallback sin JavaScript y wrapping de los artefactos.

## Pendientes

Validación editorial en preview de Vercel por el responsable; decisión sobre falla fiscal preexistente. La accesibilidad automatizada no equivale a certificación WCAG y las mediciones locales no representan producción.

## Rendimiento local comparativo

Tres navegaciones alternadas por versión y ancho, contextos nuevos en Chromium headless local (CPU 4× en 375 px; 1× en 1440 px). Medianas de LCP: 344 → 200 ms en 375 px y 116 → 68 ms en 1440 px. CLS = 0 en las doce navegaciones. Recursos JS transferidos: 159.140 → 159.115 bytes; CSS: 14.811 → 13.623 bytes. No se detectó regresión en esta medición local; no es Lighthouse, no reproduce red real ni demuestra el rendimiento del preview o producción.
