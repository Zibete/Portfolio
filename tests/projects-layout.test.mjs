import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const homePage = await readFile(new URL("../src/app/page.tsx", import.meta.url), "utf8");
const detailPage = await readFile(new URL("../src/app/projects/[slug]/page.tsx", import.meta.url), "utf8");
const automationPage = await readFile(new URL("../src/components/sections/automation-projects.tsx", import.meta.url), "utf8");
const complementaryPage = await readFile(new URL("../src/components/sections/complementary-evidence.tsx", import.meta.url), "utf8");

test("La sección Proyectos reúne el caso principal, las automatizaciones y las aplicaciones", () => {
  assert.match(homePage, /id="projects"/);
  assert.match(homePage, /<FeaturedProject[\s\S]*<AutomationProjects[\s\S]*<ComplementaryEvidence/);
  assert.match(automationPage, /interactive-card project-card surface-panel/);
  assert.match(complementaryPage, /interactive-card project-card/);
});

test("El detalle compacta el espacio exterior y respeta la preferencia de imagen", () => {
  assert.match(detailPage, /className="py-8 sm:py-12"/);
  assert.match(detailPage, /<Container className="space-y-6">/);
  assert.match(detailPage, /coverImageFit === "contain"/);
  assert.match(detailPage, /href="\/#projects"/);
});

test("Las tarjetas priorizan las portadas y mantienen el diagrama como respaldo", () => {
  assert.match(automationPage, /<ProjectShowcase showcase=\{showcase\}/);
  assert.match(automationPage, /: <SolutionFlow slug=\{slug\} \/>/);
  assert.match(detailPage, /<SolutionFlow slug=\{entry\.slug\}/);
  assert.match(detailPage, /entry\.frontmatter\.role/);
  assert.match(detailPage, /entry\.frontmatter\.year/);
  assert.match(complementaryPage, /aria-label=\{`Leer caso completo:/);
});

test("Las tarjetas de portada conservan su altura natural y no usan subgrillas que las estiren", () => {
  assert.match(automationPage, /grid items-start gap-4 lg:grid-cols-2/);
  assert.match(automationPage, /const wide = slug === "finance-toolkit" \|\| slug === "mail-merge-zb"/);
  assert.match(automationPage, /wide \? "lg:col-span-2" : ""/);
  assert.doesNotMatch(automationPage, /lg:row-span-4|lg:grid-rows-subgrid/);
  assert.doesNotMatch(automationPage, /className="mt-auto flex flex-wrap gap-2/);
  assert.match(complementaryPage, /grid items-start gap-5/);
});
