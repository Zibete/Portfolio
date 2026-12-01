import { strict as assert } from "node:assert";
import { readFile, readdir } from "node:fs/promises";
import { test } from "node:test";
import matter from "gray-matter";

const source = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const slugs = ["finance-toolkit", "reportbridge", "fiscal-data-lookup", "mail-merge-zb", "migrar-sap-portfolio", "zibe", "viaje-rentable-ar"];

test("Las siete portadas comparten componente accesible y dimensiones estables", async () => {
  const component = await source("src/components/projects/project-showcase.tsx");
  for (const slug of slugs) assert.ok(component.includes(slug));
  assert.match(component, /width=\{1600\}/);
  assert.match(component, /height=\{900\}/);
  assert.match(component, /alt=\{showcase.alt\}/);
  assert.match(component, /focus-visible:outline/);
  assert.match(component, /abre en otra pestaña/);
  assert.match(component, /existsSync/);
  for (const path of ["src/components/sections/automation-projects.tsx", "src/components/sections/featured-project.tsx", "src/components/sections/complementary-evidence.tsx", "src/app/projects/page.tsx", "src/app/projects/[slug]/page.tsx"]) {
    assert.match(await source(path), /<ProjectShowcase/);
  }
});

test("Las portadas presentes son WebP; se preserva la identidad fiscal y los límites de publicación", async () => {
  const directory = new URL("../public/images/projects/showcases/", import.meta.url);
  const names = await readdir(directory).catch((error) => { if (error.code === "ENOENT") return []; throw error; });
  for (const name of names.filter((name) => name.endsWith(".webp"))) {
    assert.ok(slugs.includes(name.slice(0, -5)));
    const bytes = await readFile(new URL(name, directory));
    assert.equal(bytes.toString("ascii", 0, 4), "RIFF");
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
  }
  for (const slug of slugs) {
    const { data } = matter(await source(`src/content/projects/${slug}.mdx`));
    assert.ok(data.summary.length > 60);
    assert.doesNotMatch(data.summary, /colppy/i);
  }
});
