# Verification

Ejecutar `node --test tests/*.test.mjs`, `npm run lint`, `npx tsc --noEmit` y `npm run build`. Comparar Home, listado y páginas editoriales contra master. Revisar 320, 375, 768, 1024 y 1440 px, ambos temas; navegación con teclado, foco, portadas y descarga de CV, movimiento reducido, ausencia de overflow y regresiones de CLS. Registrar resultados reales y limitaciones antes del PR.
