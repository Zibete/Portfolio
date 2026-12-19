import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { siteConfig } from "../src/content/site/site-config.ts";

const source = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("Las rutas históricas redirigen a anclas de Inicio sin afectar el detalle", async () => {
  const config = await source("next.config.ts");
  const sitemap = await source("src/app/sitemap.ts");
  const anchors = ["projects", "about", "experience", "skills", "contact"];
  for (const name of anchors) {
    assert.ok(config.includes(`source: "/${name}", destination: "/#${name}", permanent: true`));
    assert.ok(siteConfig.navItems.some((item) => item.href === `/#${name}`));
    assert.ok(!sitemap.includes(`"/${name}"`));
  }
  assert.match(config, /legacyCvFilePaths.map/);
  assert.ok(sitemap.includes('getAbsoluteUrl(`/projects/${entry.slug}`)'));
});

test("El header usa anclas reales, scrollspy y disclosure móvil nativo", async () => {
  const header = await source("src/components/layout/site-header.tsx");
  assert.match(header, /new IntersectionObserver/);
  assert.match(header, /aria-current=\{isActive/);
  assert.match(header, /<details[\s\S]*?<summary[\s\S]*?<nav/);
  assert.match(header, /event.key === "Escape"/);
  assert.doesNotMatch(header, /pushState|replaceState|scrollIntoView/);
});

test("El cierre conserva contraste local y salida directa desde el Trace", async () => {
  const styles = await source("src/app/globals.css");
  const trace = await source("src/components/sections/engineering-trace.tsx");
  const contact = await source("src/components/sections/contact-section.tsx");
  assert.match(styles, /\.closing-surface\s*\{[\s\S]*?--background: #030711;[\s\S]*?--signal: #c9f36b;/);
  assert.match(trace, /href="#contact"[\s\S]*?Saltar al contacto/);
  assert.match(contact, /id="contact" tabIndex=\{-1\}/);
  assert.match(contact, /download/);
});
