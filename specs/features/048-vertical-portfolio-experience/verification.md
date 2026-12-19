# Verification

Base: master `624b863` (PR #39).

## Validaciones locales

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

## Pendiente

Revisión del autor en preview de Vercel. Auditoría general de tests y rendimiento fuera de alcance.
