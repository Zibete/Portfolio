import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const source = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("Superficies estáticas separadas de tarjetas interactivas y sin desenfoque", async () => {
  const css = await source("src/app/globals.css");
  assert.match(css, /\.surface-panel\s*\{[^}]*background-color: var\(--card\)/);
  assert.match(css, /\.surface-inset\s*\{[^}]*background-color: var\(--background\)/);
  assert.doesNotMatch(css, /\.surface-(?:panel|inset):hover/);
  const hover = css.match(/\.project-card\.interactive-card:hover\s*\{([^}]+)\}/)?.[1];
  assert.ok(hover);
  assert.doesNotMatch(hover, /transform|scale|filter|blur\(/);
  for (const path of [
    "src/components/shared/page-section.tsx",
    "src/components/shared/page-aside.tsx",
    "src/components/sections/featured-project.tsx",
    "src/components/sections/automation-projects.tsx",
    "src/components/sections/complementary-evidence.tsx",
  ]) assert.doesNotMatch(await source(path), /backdrop-blur/);
});

test("El hero y la introducción editorial no ocultan contenido durante el montaje", async () => {
  const hero = await source("src/components/sections/home-hero.tsx");
  const intro = await source("src/components/shared/page-intro.tsx");
  for (const view of [hero, intro]) assert.doesNotMatch(view, /motion-(?:enter|reveal|delay)|scroll-reveal|interactive-card/);
});

test("La alternativa estática del inspector reduce ancho intrínseco de artefactos", async () => {
  const trace = await source("src/components/sections/engineering-trace.tsx");
  assert.match(trace, /trace-static mt-6 grid grid-cols-1/);
  assert.match(trace, /<noscript>[\s\S]*?trace-scroller\{display:none!important\}\.trace-static\{display:grid!important\}/);
  assert.match(trace, /min-w-0 font-mono[^"]*overflow-wrap:anywhere/);
  assert.match(trace, /scroll-reveal surface-panel min-w-0/);
});

test("CTA móvil del CV conserva un nombre accesible y la descarga", async () => {
  const header = await source("src/components/layout/site-header.tsx");
  assert.match(header, /download=\{download.download \|\| undefined\}/);
  assert.match(header, /aria-label=\{download.label\}/);
  assert.match(header, /className="xl:hidden">CV<\/span>/);
});
