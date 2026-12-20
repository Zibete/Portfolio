# Publicación del CV

## Versión vigente — diciembre de 2026

El PDF vigente fue actualizado por el autor en el commit `c1b1fdf`, sin cambiar su ruta: `public/files/PERALTA_MATIAS_CV.pdf` (2 páginas A4, 231.760 bytes; SHA-256 `b29176cab3473e97f71386121483bd658a03a4f1544b44f7b9d3bfa23ae2d0ae`). Reemplaza la versión de `766718c`. Se verificaron el renderizado de ambas páginas, la integridad del archivo y las tres descargas sobre el build local, incluidas las redirecciones históricas.

La ruta estable y las dos rutas históricas se definen en `src/content/site/cv.ts`. Los enlaces públicos consumen la ruta estable desde `siteConfig`; `next.config.ts` redirige las dos URLs históricas al PDF vigente (308). Los documentos anteriores se retiran del árbol público, sin reescribir el historial Git. En la experiencia vertical (feature 048), la descarga se ofrece en header, Hero y footer; Contacto se reserva para sus tres canales directos.

## Registro histórico — octubre de 2026

Los siguientes datos documentan la publicación anterior, no la versión vigente.

## Fuente elegida por el autor

**Archivo proporcionado por el autor:** `CV_PERALTA_MATÍAS.pdf`, creación septiembre de 2026, 1 página A4, Canva.

El autor indicó explícitamente **usar su documento**, sin sustituirlo por el borrador preparado en la iteración. La copia con nombre ASCII `CV_PERALTA_MATIAS_2026.pdf` tiene el mismo SHA-256:

`9b7b49f89c36d79fa5fd441d2259da4eb29fc668591af0c8e43cc7518cc369ed`

**Estado:** PDF original subido a `public/files/CV_PERALTA_MATIAS_2026.pdf` en la rama `feat/028-cv-contact-seo`. El Git blob SHA publicado es `0ede6c17f54ade6677886c3ccc5f29fb189142ee`, que coincide con el Git blob SHA calculado sobre el PDF original adjunto (726.187 bytes). No se modificó ni reexportó el documento. El enlace de descarga central fue actualizado. El PDF previo sigue disponible para enlaces históricos.

## Verificaciones de publicación

1. [x] PDF original en `public/files/CV_PERALTA_MATIAS_2026.pdf` y **únicamente en la rama de la feature** antes del merge.
2. [x] PDF de 1 página, 726.187 bytes; SHA-256 `9b7b49f89c36d79fa5fd441d2259da4eb29fc668591af0c8e43cc7518cc369ed`. Git blob verificado contra el archivo original.
3. [x] `cvFilePath` de `src/content/site/site-config.ts` actualizado a `/files/CV_PERALTA_MATIAS_2026.pdf`.
4. [x] Header, Home y Contact consumen la misma ruta central en el código.
5. [ ] Confirmar descarga de PDF sin 404 en la preview de Vercel tras el último commit.
6. [ ] Verificar Vercel verde en último SHA y revisar/autorizar el merge.

La versión anterior conservaba `public/files/CV_MATIAS_PERALTA_ANALISTA.pdf` por compatibilidad. En diciembre de 2026 ese requisito se resuelve mediante redirección permanente.

## Datos del CV que guiaron la revisión del sitio

- Cabify: Analista de Finanzas SSR, 2026–actualidad.
- PAE SL: Analista de Cuentas a Pagar, 2023–2025, y período 2016–2019.
- Estaciones AXION / PAE SL: Supervisor, 2019–2023; empleo anterior 2012–2016.
- Tecnicatura Superior en Programación, Teclab, 2022–2024.
- Proyecto de automatización de Cuentas a Pagar: productividad histórica de 60 a 500 documentos diarios, cifra presentada por el autor.

El texto del PDF **no se modificó**. No inferir que cada tecnología citada se haya implementado en producción ni añadir títulos FDE que no figuran como experiencia adquirida.
