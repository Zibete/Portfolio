# Verification

## Línea base

Master `f60b6f2`: lint y build correctos (en este entorno, la variable temporal `NEXT_TURBOPACK_EXPERIMENTAL_USE_SYSTEM_TLS_CERTS=1` permite descargar las fuentes existentes). Pruebas: 46/47. El test «El caso fiscal usa identidad genérica y no identifica al proveedor» exige literalmente “no se identifica al proveedor”; la fuente ya dice “ni se identifica al proveedor”. No se modificó el contenido ni ese test: decisión pendiente del responsable.

## Validación local — primera pasada

- `npm run lint`, `npx tsc --noEmit`, `npm run build`: correctos.
- `node --test tests/*.test.mjs`: 50/51. Única falla: la misma aserción fiscal de master. Se actualizaron únicamente contratos UI que cambiaron de forma intencional y se añadieron cuatro pruebas de diseño y accesibilidad.
- Chromium headless, build de producción local: 14 rutas (Home, cinco páginas internas, siete detalles, 404) × cinco anchos (320, 375, 768, 1024, 1440) × dos temas = 140 combinaciones. 130 respuestas 200 y diez 404 esperadas. Sin overflow horizontal, errores de página, temas incorrectos, títulos H1 duplicados ni cards pendientes con movimiento reducido.
- axe-core: 56 análisis WCAG 2/2.1 A/AA a 375 y 1440 px en ambos temas, sin violaciones automáticas detectadas. No sustituye una auditoría humana completa.
- Navegación por teclado y enlace de salto, borde verde/nitidez en hover, descarga PDF, ampliación de imagen, cambio de tema, navegación interna, etapas del Engineering Trace y cambio a movimiento reducido: verificados en Chromium.
- Sin JavaScript: inspector estático visible a 320 y 1440 px.
- Comparación visual de Home y páginas principales antes/después, modo oscuro; también revisión visual de las vistas móvil y modo claro. Se corrigió overflow del inspector estático y del título de Sobre mí, y se compactó navegación móvil sin ocultar rutas.
- Sin cambios al contenido editorial, portadas, CV, metadata, dependencias ni repos externos. El motor del Trace se conserva; se añadió fallback sin JavaScript y wrapping de los artefactos.

## Cierre y alcance diferido

Diseño visual del preview aprobado por el responsable el 18/12/2026. La auditoría integral de tests (incluida la aserción fiscal), rendimiento y accesibilidad se difiere a un PR posterior por decisión del autor. La accesibilidad automatizada no equivale a certificación WCAG y las mediciones locales no representan producción.

## Rendimiento local comparativo

Tres navegaciones alternadas por versión y ancho, contextos nuevos en Chromium headless local (CPU 4× en 375 px; 1× en 1440 px). Medianas de LCP: 344 → 200 ms en 375 px y 116 → 68 ms en 1440 px. CLS = 0 en las doce navegaciones. Recursos JS transferidos: 159.140 → 159.115 bytes; CSS: 14.811 → 13.623 bytes. No se detectó regresión en esta medición local; no es Lighthouse, no reproduce red real ni demuestra el rendimiento del preview o producción.


## Segunda pasada — revisión del autor

- Lint, TypeScript y build de producción: correctos. Sin cambios de dependencias, configuración de despliegue ni motor del Trace.
- 140 combinaciones en Chromium (14 rutas, anchos 320/375/768/1024/1440, ambos temas): sin desbordes, enlaces fuera de viewport, títulos H1 duplicados, errores JS ni reveal pendiente con movimiento reducido.
- A 1440 px, el header mide 1.200 px, sus siete enlaces comparten una fila. En Habilidades, Automatización e IA miden 694 px; las cards de una columna 339 px. Inspección visual de header, Habilidades, listado de proyectos y móvil.
- Hover real: coordenadas de luz en la card cambian al mover el puntero; borde y fondo responden, con transform y filter en none. Salir de la superficie limpia las variables. CTA: elevación -2 px, gradiente e icono de descarga +2 px. Teclado conserva foco visible; movimiento reducido y entrada táctil no actualizan coordenadas.
- Ocho análisis automatizados axe-core WCAG 2/2.1 A/AA (Home, Proyectos, Habilidades y Sobre mí en ambos temas): sin violaciones detectadas. No constituyen certificación integral.
- PDF nuevo descargable con nombre estable y SHA-256 idéntico al original del autor; las dos URLs previas responden 308 y, al seguirlas, entregan los mismos bytes. Eliminación de copias antiguas del árbol público, no del historial.
- Sin reejecutar, modificar ni auditar la suite de tests del repo en esta pasada, por decisión explícita del autor; la falla fiscal conocida queda registrada. No se midió LCP de producción ni se añadió instrumentación o CI.


## Cierre — retrato de Sobre mí

Los reportes aportados por el autor (Lighthouse 13.6.0, ruta /about en preview de Vercel) indican contaminación por extensiones: el JS sin usar señalado pertenece a scripts de extensiones; las dos incidencias de accesibilidad provienen de elementos inyectados. El noindex del preview se considera esperado. No se utiliza ese resultado como línea base comparativa de rendimiento del sitio.

Se ajustó únicamente el componente Image del retrato: carga eager, fetchPriority high y sizes de 238 px (ancho interior real). Sin cambios de contenido, geometría ni configuración global de imágenes. Lint, tipos y build de producción correctos.

Lighthouse CLI 13.6.0 en Chromium headless local sin extensiones, build de producción, una navegación por modo y versión (anterior 355fc1f frente al ajuste final):

| Métrica | Móvil antes | Móvil después | Escritorio antes | Escritorio después |
| --- | ---: | ---: | ---: | ---: |
| Rendimiento | 92 | 97 | 100 | 100 |
| Accesibilidad | 100 | 100 | 100 | 100 |
| FCP | 779 ms | 767 ms | 210 ms | 211 ms |
| LCP | 2.749 ms | 2.673 ms | 210 ms | 211 ms |
| TBT | 234 ms | 47 ms | 0 ms | 49 ms |
| CLS | 0 | 0 | 0 | 0 |

El diagnóstico de descubrimiento del LCP móvil pasa de fallar a aprobar sus tres criterios. El retrato conserva sus dimensiones visibles (238 × 298 px); el candidato descargado sigue siendo 640 px en móvil y 256 px en escritorio. No se atribuye ahorro en bytes al ajuste ni se afirma causalidad de cada variación de las métricas; son muestras individuales de laboratorio local, no mediciones de Vercel ni de usuarios reales. Siguiente PR: medición controlada multi-ruta, auditoría de tests, rendimiento y accesibilidad. No se modificó ni reejecutó la suite de tests en el cierre.
