import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const width of [375, 1440]) {
  test.describe(`Accesibilidad a ${width}px`, () => {
    test.use({ viewport: { width, height: 900 }, reducedMotion: "reduce" });

    test("Inicio pasa las reglas WCAG A/AA automatizables en ambos temas", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator("html")).toHaveClass(/dark/);
      for (const theme of ["dark", "light"]) {
        if (theme === "light") {
          await page.getByRole("button", { name: "Cambiar a tema claro" }).click();
          await expect(page.locator("html")).toHaveClass(/light/);
        }
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();
        expect(results.violations.map(({ id, nodes }) => ({
          id,
          targets: nodes.map(({ target }) => target),
        })), theme).toEqual([]);
      }
    });
  });
}
