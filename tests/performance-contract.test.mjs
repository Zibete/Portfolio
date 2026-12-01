import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const source = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("El contenido principal del Home no espera animaciones ni fuerza la precarga del retrato", async () => {
  const hero = await source("src/components/sections/home-hero.tsx");
  assert.doesNotMatch(hero, /motion-(enter|delay|reveal)/);
  assert.doesNotMatch(hero, /\b(priority|preload)\b/);
  assert.match(hero, /loading="eager"/);
  assert.match(hero, /304px, 256px/);
});

test("Las portadas mantienen su resolución original y descargan un tamaño adaptado", async () => {
  const showcase = await source("src/components/projects/project-showcase.tsx");
  assert.match(showcase, /loading="lazy"/);
  assert.match(showcase, /calc\(100vw - 90px\)/);
  assert.match(showcase, /href=\{showcase.src\}/);
  assert.match(showcase, /width=\{1600\}/);
  assert.match(showcase, /height=\{900\}/);
});

test("La navegación global no precarga rutas secundarias al entrar", async () => {
  const header = await source("src/components/layout/site-header.tsx");
  const footer = await source("src/components/layout/site-footer.tsx");
  assert.equal((header.match(/<Link\b/g) ?? []).length, (header.match(/prefetch=\{false\}/g) ?? []).length);
  assert.match(footer, /prefetch=\{false\}/);
});

test("Las animaciones fuera de pantalla no reservan capas de composición permanentemente", async () => {
  const styles = await source("src/app/globals.css");
  const pending = styles.match(/\[data-scroll-reveal="pending"\]\s*\{([^}]+)\}/)?.[1];
  assert.ok(pending);
  assert.doesNotMatch(pending, /will-change/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
});

test("Los componentes globales de cliente reciben solo los datos de configuración necesarios", async () => {
  const header = await source("src/components/layout/site-header.tsx");
  const shell = await source("src/components/layout/site-shell.tsx");
  const provider = await source("src/components/shared/theme-provider.tsx");
  const layout = await source("src/app/layout.tsx");
  assert.doesNotMatch(header, /content\/site\/site-config/);
  assert.doesNotMatch(provider, /content\/site\/site-config/);
  assert.match(shell, /<SiteHeader name=\{siteConfig.name\} navItems=\{siteConfig.navItems\}/);
  assert.match(layout, /<ThemeProvider defaultTheme=\{siteConfig.defaultTheme\}/);
});
