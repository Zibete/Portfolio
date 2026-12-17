import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const listPage = await readFile(new URL("../src/app/projects/page.tsx", import.meta.url), "utf8");
const detailPage = await readFile(new URL("../src/app/projects/[slug]/page.tsx", import.meta.url), "utf8");
const automationPage = await readFile(new URL("../src/components/sections/automation-projects.tsx", import.meta.url), "utf8");
const complementaryPage = await readFile(new URL("../src/components/sections/complementary-evidence.tsx", import.meta.url), "utf8");

test("El listado compacta sus separaciones y conserva las cards de estudio", () => {
  assert.match(listPage, /className="pt-8 pb-10 sm:pt-10 sm:pb-13"/);
  assert.match(listPage, /className="space-y-6"/);
  assert.match(listPage, /grid items-start gap-4 lg:grid-cols-2/);
  assert.match(listPage, /const wide = entry.frontmatter.featured \|\| entry.slug === "finance-toolkit" \|\| entry.slug === "mail-merge-zb"/);
  assert.match(listPage, /wide \? "lg:col-span-2" : ""/);
  assert.match(listPage, /Caso de automatización/);
});

test("El detalle compacta el espacio exterior y respeta la preferencia de imagen", () => {
  assert.match(detailPage, /className="py-8 sm:py-12"/);
  assert.match(detailPage, /<Container className="space-y-6">/);
  assert.match(detailPage, /coverImageFit === "contain"/);
  assert.match(listPage, /coverImageFit === "contain"/);
});

test("El listado prioriza las portadas y mantiene el diagrama como respaldo", () => {
  assert.match(listPage, /const hasFlow = hasSolutionFlow\(entry\.slug\)/);
  assert.match(listPage, /const showCover = !hasFlow/);
  assert.match(listPage, /\{hasFlow && !showcase \? <SolutionFlow slug=\{entry\.slug\} \/> : null\}/);
  assert.match(listPage, /<ProjectShowcase showcase=\{showcase\}/);
  assert.match(detailPage, /<SolutionFlow slug=\{entry\.slug\}/);
  assert.doesNotMatch(listPage, /<SolutionFlow[^>]*\bcompact\b/);
  assert.doesNotMatch(listPage, /lg:w-64/);
  assert.match(listPage, /<dl className="min-w-0/);
  assert.match(listPage, /aria-labelledby=\{\x60project-title-/);
  assert.match(listPage, /min-h-10 w-full sm:w-fit/);
});


test("Las tarjetas de portada conservan su altura natural y no usan subgrillas que las estiren", () => {
  assert.match(automationPage, /grid items-start gap-4 lg:grid-cols-2/);
  assert.match(automationPage, /const wide = slug === "finance-toolkit" \|\| slug === "mail-merge-zb"/);
  assert.match(automationPage, /wide \? "lg:col-span-2" : ""/);
  assert.doesNotMatch(automationPage, /lg:row-span-4|lg:grid-rows-subgrid/);
  assert.doesNotMatch(automationPage, /className="mt-auto flex flex-wrap gap-2/);
  assert.match(complementaryPage, /grid items-start gap-5/);
});
