# Presentación visual y narrativa de proyectos

Base: master
Rama: feat/project-showcases

## Qué se cambió

- Narrativas centradas en problemas y valor funcional.
- Componente compartido de portadas para Home, Proyectos y detalle, con ampliación nativa y fallback.
- Contratos editoriales y pruebas actualizados; diagramas técnicos preservados.

## Commits incluidos

- feat: prepare project showcases and value-led narratives

## Validación

- Pendiente de incorporar los siete WebP revisados y verificar CI y QA visual.

## Rendimiento

- Hero visible desde el primer render; retrato con carga adaptativa.
- Tamaños de portadas ajustados al contenedor; originales intactos.
- Prefetch secundario desactivado y reveal fuera de la fase de layout.
- Pruebas de contrato y protocolo de medición Lighthouse sin extensiones.
- Configuración editorial fuera del grafo cliente global y actualización del contrato de altura natural de las tarjetas.
