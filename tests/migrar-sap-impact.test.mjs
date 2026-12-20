import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const root = new URL("../", import.meta.url);
const source = (path) => readFile(new URL(path, root), "utf8");

test("La fuente tipada conserva alcance SAP FI observado y eficiencia estimada sin confundirlos", async () => {
  const { migrarSapImpact } = await import("../src/content/site/migrar-sap-impact.ts");
  assert.equal(migrarSapImpact.observed.share, "54,6 %");
  assert.equal(migrarSapImpact.observed.shareValue, 54.6);
  assert.equal(migrarSapImpact.observed.invoices, "3.932");
  assert.equal(migrarSapImpact.observed.totalInvoices, "7.198");
  assert.equal(migrarSapImpact.observed.suppliers, "57");
  assert.match(migrarSapImpact.observed.boundary, /no (?:indica|mide) el porcentaje automatizado/);
  assert.equal(migrarSapImpact.estimated.reduction, "≈86 %");
  assert.equal(migrarSapImpact.estimated.before, "150 s");
  assert.equal(migrarSapImpact.estimated.after, "21 s");
  assert.match(migrarSapImpact.estimated.boundary, /estimación|estimado/i);
  assert.equal(Object.hasOwn(migrarSapImpact, "sourceUrl"), false);
});

test("Home reemplaza las tres fichas de metadata por dos bloques de impacto accesibles", async () => {
  const featured = await source("src/components/sections/featured-project.tsx");
  assert.match(featured, /migrarSapImpact\.observed\.share/);
  assert.match(featured, /migrarSapImpact\.estimated\.reduction/);
  assert.match(featured, /role="meter"/);
  assert.match(featured, /aria-valuenow=\{migrarSapImpact\.observed\.shareValue\}/);
  assert.match(featured, /className="sr-only"> a <\/span>/);
  assert.match(featured, /lg:grid-rows-2/);
  assert.doesNotMatch(featured, /featuredProjectContent\.metadata|metadataMotionDelays|focusPreview/);
});

test("El caso destacado y el detalle presentan el impacto sin sustituir metadatos útiles", async () => {
  const featured = await source("src/components/sections/featured-project.tsx");
  const detailPage = await source("src/app/projects/[slug]/page.tsx");
  const detail = await source("src/content/projects/migrar-sap-portfolio.mdx");
  assert.match(featured, /migrarSapImpact\.observed\.share/);
  assert.match(featured, /migrarSapImpact\.observed\.shareDescription/);
  assert.match(featured, /migrarSapImpact\.estimated\.reduction/);
  assert.match(detail, /import \{ migrarSapImpact \} from/);
  assert.match(detail, /migrarSapImpact\.observed\.invoices/);
  assert.match(detail, /migrarSapImpact\.estimated\.before/);
  assert.doesNotMatch(detail, /migrarSapImpact\.sourceUrl|Fuente editorial de las métricas/);
  assert.doesNotMatch(detail, /(?:60\s*(?:a|→)\s*500|ocho veces|~60|~500)/i);
  assert.match(detailPage, /entry\.frontmatter\.role/);
});

test("Experiencia y límites editoriales usan el mismo corte PAE/AXION sin atribuirlo a Cabify", async () => {
  const { profileContent } = await import("../src/content/site/profile-content.ts");
  const { siteConfig } = await import("../src/content/site/site-config.ts");
  const experience = await source("src/content/experience/pan-american-energy-axion-ap.mdx");
  assert.equal(Object.hasOwn(profileContent.experience, "metrics"), false);
  const trajectory = await source("src/components/sections/profile-experience.tsx");
  assert.match(trajectory, /href="\/projects\/migrar-sap-portfolio"/);
  assert.match(trajectory, /experience\.aside\.description/);
  assert.match(profileContent.experience.aside.description, /PAE \/ AXION/);
  assert.match(profileContent.experience.aside.description, /no.*Cabify/i);
  const migrarSapCase = siteConfig.projectEvidence.cases.find((item) => item.id === "migrar-sap");
  assert.ok(migrarSapCase);
  assert.match(migrarSapCase.boundary, /observado/i);
  assert.match(migrarSapCase.boundary, /estimad[oa]/i);
  assert.doesNotMatch(experience, /evolución de productividad|mejora de productividad documentada/i);
  const relevantContent = [
    await source("src/content/site/site-config.ts"),
    await source("src/content/site/profile-content.ts"),
    experience,
  ].join("\n");
  assert.doesNotMatch(relevantContent, /de ~60|~60 a ~500|70 % del monto|alrededor del 70 %/);
});
