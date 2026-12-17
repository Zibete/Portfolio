# Feature 047 — UI/UX modernization

Modernizar la presentación integral del portfolio con composición modular de proyectos, jerarquía editorial y movimiento moderado. Mantener dark-first, verde signal, Manrope y Space Grotesk, rutas, contenido, evidencias y arquitectura existentes.

- Priorizar el caso principal y FinanceToolkit sin alterar el orden editorial.
- Diferenciar superficies estáticas e interactivas; conservar bordes neutros en reposo, señal verde en interacción y foco visible.
- Las cards mantienen altura natural, el DOM conserva el orden de lectura y las portadas no se recortan.
- Animar únicamente tarjetas fuera del viewport con un único observador y espera acotada; contenido inicial y alternativa de movimiento reducido siempre visibles.
- No introducir dependencias, modificar datos/afirmaciones, publicar nuevos recursos empresariales ni cambiar el motor del Engineering Trace.

## Aceptación

Validar rutas, portadas, enlaces, descarga CV, ambos temas, teclado, contraste, reducción de movimiento y anchos móviles/escritorio. Comparar contra master. Ejecutar pruebas del repo, lint, tipos y build.
