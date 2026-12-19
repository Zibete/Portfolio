import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import matter from "gray-matter";

const source = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("Home agrupa todos los proyectos antes de la trayectoria y del inspector", async () => {
  const home = await source("src/app/page.tsx");
  const order = ["<HomeHero", "<FeaturedProject", "<AutomationProjects", "<ComplementaryEvidence", "<ProfileExperience", "<SkillsSection", "<EngineeringTrace", "<ContactSection"];
  const positions = order.map((part) => home.indexOf(part));
  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
});

test("Solo Mail Merge tiene código público entre los cuatro casos recientes", async () => {
  const registry = await source("src/content/projects/registry.ts");
  for (const slug of ["finance-toolkit", "reportbridge", "fiscal-data-lookup", "mail-merge-zb"]) {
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
  const slugs = ["migrar-sap-portfolio", "finance-toolkit", "reportbridge", "fiscal-data-lookup", "mail-merge-zb", "zibe", "viaje-rentable-ar"];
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


test("El caso fiscal usa identidad genérica y no identifica al proveedor", async () => {
  const { data, content } = matter(await source("src/content/projects/fiscal-data-lookup.mdx"));
  assert.equal(data.title, "Consulta de datos fiscales y padrones");
  assert.match(content, /no se identifica al proveedor/);
  assert.equal(data.githubUrl, undefined);
  const registry = await source("src/content/projects/registry.ts");
  assert.ok(registry.includes("fiscal-data-lookup.mdx"));
  assert.equal((registry.match(/\.mdx"/g) ?? []).length, 7);
});

test("Las tarjetas Android comparten el hover y foco de los proyectos", async () => {
  const cards = await source("src/components/sections/complementary-evidence.tsx");
  assert.match(cards, /interactive-card project-card/);
  assert.match(cards, /aria-label=\{\x60Leer caso completo:/);
});

test("Selección signal, navegación por teclado y diagramas adaptables", async () => {
  const css = await source("src/app/globals.css");
  assert.match(css, /::selection\s*\{\s*background-color: var\(--signal\);\s*color: var\(--signal-foreground\);/);
  assert.match(css, /forced-colors: active/);
  assert.match(css, /@container solution-flow/);
  assert.match(css, /:focus-visible\s*\{\s*outline: 2px solid var\(--signal\)/);
  const shell = await source("src/components/layout/site-shell.tsx");
  assert.match(shell, /href="#main-content"/);
  assert.match(shell, /id="main-content" tabIndex=\{-1\}/);
  const header = await source("src/components/layout/site-header.tsx");
  assert.match(header, /aria-label="Navegación principal"/);
});

test("El color de selección supera 4,5:1 en ambos temas", async () => {
  const css = await source("src/app/globals.css");
  const luminance = (hex) => {
    const values = hex.slice(1).match(/../g).map((part) => parseInt(part, 16) / 255);
    const linear = values.map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
  };
  const pairs = [...css.matchAll(/--signal: (#[0-9a-f]{6});\s*--signal-foreground: (#[0-9a-f]{6});/gi)];
  assert.equal(pairs.length, 3);
  for (const [, bg, fg] of pairs) {
    const [dark, light] = [luminance(bg), luminance(fg)].sort((a, b) => a - b);
    assert.ok((light + 0.05) / (dark + 0.05) >= 4.5);
  }
});

test("Los diagramas reservan espacio para flechas y mantienen títulos dentro de columnas iguales", async () => {
  const css = await source("src/app/globals.css");
  const flow = await source("src/components/projects/solution-flow.tsx");
  const home = await source("src/components/sections/automation-projects.tsx");
  assert.match(css, /grid-template-columns: repeat\(3, minmax\(0, 1fr\)\)/);
  assert.match(css, /\.solution-flow-lanes \.solution-flow-arrow\s*\{\s*position: absolute/);
  assert.match(css, /\.solution-flow-lanes \.solution-flow-heading\s*\{\s*flex-direction: column/);
  assert.match(flow, /<span className="min-w-0 \[overflow-wrap:anywhere\]">\{lane.title\}/);
  assert.match(flow, /title: "Procesamiento"/);
  assert.match(home, /grid items-start gap-4 lg:grid-cols-2/);
  assert.doesNotMatch(home, /lg:grid-rows-subgrid/);
  assert.match(home, /: <SolutionFlow slug=\{slug\}/);
});
