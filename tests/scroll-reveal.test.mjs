import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const source = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("El reveal se monta una sola vez desde el shell común del sitio", async () => {
  const shell = await source("src/components/layout/site-shell.tsx");
  const component = await source("src/components/shared/scroll-reveal.tsx");
  assert.match(shell, /<ScrollReveal\s*\/>/);
  assert.match(component, /useEffect/);
  assert.match(component, /IntersectionObserver/);
  assert.match(component, /observer\.unobserve/);
  assert.match(component, /element\.parentElement\?\.closest\(CARD_SELECTOR\)/);
  assert.match(component, /MutationObserver/);
  assert.match(component, /record\.addedNodes/);
  assert.match(component, /record\.removedNodes/);
  assert.doesNotMatch(component, /useLayoutEffect/);
  assert.match(component, /entry\.boundingClientRect\.top/);
  assert.match(component, /mutations\.observe\(main,/);
  assert.match(component, /focusin/);
  assert.match(component, /motion\.addEventListener\("change"/);
});

test("El reveal respeta movimiento reducido y mantiene el contenido visible ante fallbacks", async () => {
  const component = await source("src/components/shared/scroll-reveal.tsx");
  const styles = await source("src/app/globals.css");
  assert.match(component, /prefers-reduced-motion: reduce/);
  assert.match(component, /!\("IntersectionObserver" in window\)/);
  assert.match(styles, /\[data-scroll-reveal="pending"\]/);
  assert.match(styles, /\[data-scroll-reveal="visible"\]/);
  assert.match(styles, /\[data-scroll-reveal="pending"\]:focus-within/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
});

test("Las tarjetas interactivas y las superficies editoriales usan el mismo reveal", async () => {
  const component = await source("src/components/shared/scroll-reveal.tsx");
  assert.match(component, /\.interactive-card, \.interactive-card-subtle, \.scroll-reveal/);
  for (const path of [
    "src/components/sections/skills-section.tsx",
    "src/components/projects/solution-flow.tsx",
    "src/components/projects/migrar-sap-results.tsx",
    "src/components/sections/engineering-trace.tsx",
  ]) {
    assert.match(await source(path), /scroll-reveal/);
  }
});

test("El reveal espera a que la tarjeta entre en pantalla sin retrasar el contenido inicial", async () => {
  const component = await source("src/components/shared/scroll-reveal.tsx");
  const styles = await source("src/app/globals.css");
  assert.match(component, /rootMargin: "0px 0px -56px 0px"/);
  assert.match(component, /!pending && entry\.boundingClientRect\.top < window\.innerHeight/);
  assert.match(component, /pending && \(entry\.isIntersecting \|\| entry\.boundingClientRect\.top <= 0\)/);
  assert.match(component, /if \(!motion\.matches\) scan\(main\)/);
  const visible = styles.match(/\[data-scroll-reveal="visible"\]\s*\{([^}]+)\}/)?.[1];
  assert.ok(visible);
  assert.match(visible, /opacity 740ms[^;]*90ms/);
  assert.match(visible, /translate 740ms[^;]*90ms/);
  assert.match(visible, /var\(--reveal-delay, 90ms\)/);
  assert.match(styles, /\.reveal-group > :nth-child\(3n \+ 2\)\s*\{\s*--reveal-delay: 180ms/);
  assert.match(styles, /\.reveal-group > :nth-child\(3n\)\s*\{\s*--reveal-delay: 270ms/);
  const focus = styles.match(/\[data-scroll-reveal="visible"\]:focus-within\s*\{([^}]+)\}/)?.[1];
  assert.ok(focus);
  assert.doesNotMatch(focus, /opacity \d+ms|translate \d+ms/);
});
