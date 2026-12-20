# 002 Arquitectura de información

Estado vigente tras la feature [048 — Vertical portfolio experience](features/048-vertical-portfolio-experience/spec.md).

## Rutas principales

- `/`: presentación profesional en un recorrido vertical.
- `/projects/[slug]`: detalle individual de cada caso de estudio publicado.
- `/files/PERALTA_MATIAS_CV.pdf`: descarga del CV vigente, definida en `src/content/site/cv.ts`.

Las antiguas rutas `/projects`, `/about`, `/experience`, `/skills` y `/contact` redirigen permanentemente (308) a sus anclas en Inicio. Las URLs históricas del PDF redirigen al archivo vigente. El sitemap lista Inicio y los casos publicados, no redirecciones ni fragmentos.

## Recorrido y navegación

| Sección | Propósito |
| --- | --- |
| `#inicio` | Identidad, propuesta profesional y acceso al CV. |
| `#projects` | Caso principal de automatización, proyectos empresariales y aplicaciones Android. |
| `#about` | Resumen y contexto profesional. |
| `#experience` | Trayectoria y alcance de las experiencias. |
| `#skills` | Capacidades agrupadas por uso real. |
| `#engineering-trace` | Cinco prácticas de ingeniería con evidencia de distintos proyectos. |
| `#contact` | Correo electrónico, LinkedIn y GitHub con jerarquía equivalente. |

El header enlaza las seis secciones posteriores al Hero y ofrece la descarga del CV. La marca y el footer permiten regresar al inicio; el footer también ofrece el CV como enlace secundario.

## Fuentes de contenido

- Copy y configuración: `src/content/site/`.
- Casos de estudio y trayectoria: archivos MDX locales.
- Recursos públicos: `public/images/`, `public/og/` y `public/files/`.

No hay cuentas de usuario, administración, formulario de contacto ni taxonomía de blog.
