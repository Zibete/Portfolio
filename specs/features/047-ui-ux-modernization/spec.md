# Feature 047 — UI/UX modernization

Modernizar la presentación integral del portfolio con composición modular de proyectos, jerarquía editorial y movimiento moderado. Mantener dark-first, verde signal, Manrope y Space Grotesk, rutas, contenido, evidencias y arquitectura existentes.

- Priorizar el caso principal y FinanceToolkit sin alterar el orden editorial.
- Diferenciar superficies estructurales y cards; conservar bordes neutros en reposo, señal verde en interacción y foco visible. Spotlight radial localizado siguiendo el cursor en cards y CTA principal, con menor intensidad en superficies editoriales. Mantener textos e imágenes sin escalado ni desenfoque.
- Header flotante independiente de hasta 1.200 px de ancho efectivo, padding horizontal de 28 px en escritorio, CTA y selector de tema a la derecha; navegación visible y adaptable en anchos menores.
- En Habilidades, Automatización e IA asistiendo ingeniería ocupan ambas columnas mediante una propiedad explícita del grupo; las demás mantienen sus parejas y orden de lectura.
- Botones y navegación: elevación de 2 px, pulsación de 1 px, animación direccional del icono en acciones y luz localizada solo en CTA primarios. Sin movimiento ni seguimiento del puntero al solicitar movimiento reducido o usar entrada táctil.
- Publicar el PDF original suministrado por el autor en una única URL estable; redirigir las dos URLs anteriores al recurso vigente.
- Las cards mantienen altura natural, el DOM conserva el orden de lectura y las portadas no se recortan.
- El retrato de Sobre mí se carga inmediatamente con prioridad alta y `sizes="238px"`, sin modificar geometría ni configuración global de imágenes.
- Animar únicamente tarjetas fuera del viewport con un único observador y espera acotada; contenido inicial y alternativa de movimiento reducido siempre visibles.
- No introducir dependencias, modificar datos/afirmaciones, publicar nuevos recursos empresariales ni cambiar el motor del Engineering Trace.

## Aceptación

Validar rutas, portadas, enlaces, descarga CV, ambos temas, teclado, contraste, reducción de movimiento y anchos móviles/escritorio. Comparar contra master. Ejecutar lint, tipos y build; la auditoría de tests de contrato queda explícitamente diferida a un PR posterior por decisión del responsable.
