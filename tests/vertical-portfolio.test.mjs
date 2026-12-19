import { strict as assert } from "node:assert";
import { test } from "node:test";
import { siteConfig } from "../src/content/site/site-config.ts";
import { hasProjectMdxModule, getProjectMdxModule } from "../src/content/projects/registry.ts";

test("La navegación editorial usa anclas únicas y un enlace de descarga", () => {
  const sections = siteConfig.navItems.filter((item) => !item.download);
  const anchors = sections.map((item) => item.href);
  assert.deepEqual(anchors, ["/#projects", "/#about", "/#experience", "/#skills", "/#engineering-trace", "/#contact"]);
  const downloads = siteConfig.navItems.filter((item) => item.download);
  assert.equal(downloads.length, 1);
  assert.equal(downloads[0].href, siteConfig.assets.cvFilePath);
});

test("El registro MDX rechaza slugs inexistentes y propiedades heredadas", async () => {
  for (const slug of ["no-existe", "__proto__", "constructor", "toString"]) {
    assert.equal(hasProjectMdxModule(slug), false, slug);
    assert.equal(await getProjectMdxModule(slug), null, slug);
  }
});
