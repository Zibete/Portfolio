import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import matter from "gray-matter";

const source = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("Home presenta soluciones antes del inspector y conserva evidencia Android", async () => {
  const home = await source("src/app/page.tsx");
  const order = ["<HomeHero", "<FeaturedProject", "<AutomationProjects", "<EngineeringTrace", "<ComplementaryEvidence"];
  const positions = order.map((part) => home.indexOf(part));
  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
});

test("Solo Mail Merge tiene código público entre los cuatro casos recientes", async () => {
  const registry = await source("src/content/projects/registry.ts");
  for (const slug of ["finance-toolkit", "reportbridge", "consulta-colppy", "mail-merge-zb"]) {
    const { data } = matter(await source(`src/content/projects/${slug}.mdx`));
    assert.equal(data.published, true);
    assert.ok(registry.includes(slug));
    if (slug === "mail-merge-zb") assert.equal(data.githubUrl, "https://github.com/Zibete/mailmerge-zb");
    else {
      assert.equal(data.githubUrl, undefined);
      assert.equal(data.demoUrl, undefined);
    }
  }
});

test("Los esquemas son conceptuales y las cifras de Mail Merge distinguen validación", async () => {
  const flow = await source("src/components/projects/solution-flow.tsx");
  assert.match(flow, /no ejecuta consultas/);
  assert.match(flow, /no representa una extracción real/);
  const mail = await source("src/content/projects/mail-merge-zb.mdx");
  assert.match(mail, /380 pruebas offline aprobadas/);
  assert.match(mail, /382 pruebas en una rama/);
  assert.match(mail, /checklist integral de aceptación/);
});

test("Los cuatro casos recientes preceden a las aplicaciones Android", async () => {
  const slugs = ["migrar-sap-portfolio", "finance-toolkit", "reportbridge", "consulta-colppy", "mail-merge-zb", "zibe", "viaje-rentable-ar"];
  const order = await Promise.all(slugs.map(async (slug) => matter(await source(`src/content/projects/${slug}.mdx`)).data.order));
  assert.deepEqual(order, [1, 2, 3, 4, 5, 6, 7]);
});

test("Migrar SAP conserva un flujo con tres usos de la tabla y datos descargables", async () => {
  const flow = await source("src/components/projects/solution-flow.tsx");
  assert.match(flow, /Validación por fila.*Reporte de pendientes.*Verificación en SAP FI/);
  const csv = await source("public/evidence/projects/migrar-sap-data.csv");
  assert.match(csv, /3932/);
  assert.match(csv, /7198/);
  assert.match(csv, /Estimaci[oó]n|Estimado/);
  const result = await source("src/components/projects/migrar-sap-results.tsx");
  assert.match(result, /observed\.shareValue/);
  assert.match(result, /estimated\.boundary/);
});
