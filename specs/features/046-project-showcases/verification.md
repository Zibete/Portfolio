# Verification

Ejecutar `node --test tests/*.test.mjs`, `npm run lint`, `npx tsc --noEmit` y `npm run build`. Verificar las siete portadas a 320, 768 y 1440 px, sin recorte ni overflow; probar ampliación por teclado, foco visible, enlaces y temas. Confirmar anonimización y fidelidad de los ejemplos. Comprobar que las tarjetas de automatización y evidencia conservan su altura natural, sin estiramiento por la grilla. Verificar la aparición progresiva al entrar en viewport en todas las páginas, navegación interna, fallback sin JavaScript y respeto de `prefers-reduced-motion`. No publicar imágenes con identificadores reales ni presentar resultados sintéticos como evidencia funcional.

## Rendimiento — línea base no controlada

Lighthouse 13.5.0, Home preview: performance 43, LCP 7.8 s (párrafo del hero), FCP 1.7 s, TBT 6364 ms, CLS 0. Una extensión registra 6040 ms de CPU; los hallazgos de JS/CSS sin uso corresponden principalmente a extensiones. Las portadas y retrato presentan ahorro potencial de 95 KiB según Lighthouse. No atribuir la mejora posterior a los cambios sin repetir la prueba en condiciones equivalentes. Revisar LCP ≤2.5 s, TBT ≤200 ms, CLS ≤0.1 como metas de laboratorio, no como resultados obtenidos. Conservar noindex del preview.

Los componentes cliente globales reciben solo navegación, nombre y tema desde el servidor; no importan el objeto editorial completo. El retrato conserva carga eager para escritorio sin preload forzado. El reporte de CSS (15 KiB transferidos) y fuentes (dos WOFF2, 47 KiB) no justifica eliminar estilos o tipografías; se explicita swap. Mantener Next.js y su bundle base sin cambios de compatibilidad.

## Segunda medición aportada por el usuario (previa al ajuste final)

Lighthouse 13.5.0: performance 55, LCP 4.0 s, FCP 1.8 s, TBT 5420 ms, CLS 0; accesibilidad 91, buenas prácticas 100, SEO 69. Persiste la advertencia de extensiones e IndexedDB. No es una comparación controlada ni una medición del ajuste final.

Reveal: activar 56 px dentro del viewport, transición de 740 ms con 90 ms de espera, sin capas permanentes ni listeners de scroll. Las tarjetas visibles inicialmente no se ocultan; el foco y movimiento reducido eliminan la espera. Verificar también navegación interna, desplazamiento rápido y cambio de preferencia de movimiento.
