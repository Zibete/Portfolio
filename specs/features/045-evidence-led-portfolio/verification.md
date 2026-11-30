# Verification

Ejecutar `node --test tests/*.test.mjs`, `npm run lint`, `npx tsc --noEmit` y `npm run build`. Revisar Home y casos en ambos temas, móvil/escritorio, foco y navegación del inspector. Verificar que ningún caso privado enlace código ni muestre datos reales. No considerar una demo conceptual una validación funcional.

## Refinamiento UX/UI

Comprobar el borde verde de ambas cards Android con mouse y teclado, selección de texto en ambos temas, navegación con Tab y enlace de salto, diagramas en contenedores angostos y contraste de los tokens. Confirmar que el caso fiscal tiene título y ruta genéricos y no identifica al proveedor. La revisión estática no sustituye QA en navegador.

## Ajuste visual final

Verificar el título Procesamiento y los demás encabezados a ambos lados de los umbrales del contenedor (27rem y 38rem), con flechas en los espacios reservados y sin scroll horizontal. En escritorio, las tarjetas de cada fila alinean descripción, diagrama, tecnologías y acciones mediante subgrid; en móvil conservan el flujo vertical.

## Listado de proyectos

Comprobar que los diagramas dejan de estar forzados a una columna de 16rem, se distribuyen horizontalmente cuando el contenedor lo permite y permanecen verticales en móvil. Confirmar que el pie mantiene rol, período y enlace al caso; las portadas Android siguen respetando su ajuste. Validar sin modificar Home ni los casos individuales.
