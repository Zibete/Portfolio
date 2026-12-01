# Presentación visual y narrativa de proyectos

Base: master
Rama: feat/project-showcases

## Qué se cambió

- Narrativas centradas en problemas y valor funcional.
- Componente compartido de portadas para Home, Proyectos y detalle, con ampliación nativa y fallback.
- Contratos editoriales y pruebas actualizados; diagramas técnicos preservados.

## Commits incluidos

- feat: prepare project showcases and value-led narratives
- perf: prioritize initial content and reduce portfolio loading work
- perf: preserve desktop portrait loading and remove redundant motion delays
- perf: keep editorial config out of global client bundle
- fix: restore deliberate viewport card reveal

## Validación

- Siete portadas WebP incorporadas; validación visual final por el usuario y suite local completa pendientes.

## Rendimiento

- Hero visible desde el primer render; retrato con carga adaptativa.
- Tamaños de portadas ajustados al contenedor; originales intactos.
- Prefetch secundario desactivado y reveal fuera de la fase de layout.
- Pruebas de contrato y protocolo de medición Lighthouse sin extensiones.
- Configuración editorial fuera del grafo cliente global y actualización del contrato de altura natural de las tarjetas.

## Ajuste visual final

- Reveal al entrar 56 px en viewport, 740 ms de transición y 90 ms de espera. Hero inmediato; foco y movimiento reducido sin espera.
- Segunda medición aportada antes del ajuste: 55 performance, LCP 4.0 s, CLS 0; persiste advertencia de extensiones.
