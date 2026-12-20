import { expect, test } from "@playwright/test";
import { cvFilePath, legacyCvFilePaths } from "../../src/content/site/cv";

const slugs = [
  "migrar-sap-portfolio", "finance-toolkit", "reportbridge",
  "fiscal-data-lookup", "mail-merge-zb", "zibe", "viaje-rentable-ar",
];
const legacySections = ["projects", "about", "experience", "skills", "contact"];

test("Inicio conserva el recorrido editorial y los siete casos", async ({ page }) => {
  await page.goto("/#experience");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  const ids = await page.locator("main [id]").evaluateAll((nodes) => nodes.map((node) => node.id));
  const ordered = ["inicio", "projects", "featured-project", "automation-projects", "applications", "about", "experience", "skills", "engineering-trace", "contact"];
  expect(ids.filter((id) => ordered.includes(id))).toEqual(ordered);
  for (const slug of slugs) {
    await expect(page.locator(`#projects a[href="/projects/${slug}"]`)).not.toHaveCount(0);
  }
  const navigation = page.getByRole("navigation", { name: "Navegación principal", exact: true });
  await expect(navigation.getByRole("link", { name: "Experiencia" })).toHaveAttribute("aria-current", "location");
  await navigation.getByRole("link", { name: "Habilidades" }).click();
  await expect(page).toHaveURL(/#skills$/);
  await expect(navigation.getByRole("link", { name: "Habilidades" })).toHaveAttribute("aria-current", "location");
});

test("URLs antiguas, sitemap, detalles, 404 y PDF funcionan en producción", async ({ request, page }) => {
  for (const name of legacySections) {
    const response = await request.get(`/${name}`, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe(`/#${name}`);
  }
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  const paths = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  expect(paths.sort()).toEqual(["/", ...slugs.map((slug) => `/projects/${slug}`)].sort());
  for (const slug of slugs) {
    const response = await request.get(`/projects/${slug}`);
    expect(response.status(), slug).toBe(200);
  }
  for (const slug of ["no-existe", "__proto__", "constructor", "toString"]) {
    expect((await request.get(`/projects/${slug}`)).status(), slug).toBe(404);
  }
  for (const legacy of legacyCvFilePaths) {
    const response = await request.get(legacy, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe(cvFilePath);
  }
  const pdf = await request.get(cvFilePath);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");

  await page.goto("/projects/viaje-rentable-ar");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Viaje Rentable");
  await page.getByRole("link", { name: "Volver a proyectos" }).click();
  await expect(page).toHaveURL(/#projects$/);
  const download = page.waitForEvent("download");
  await page.getByRole("banner").getByRole("link", { name: "Descargar CV" }).click();
  expect((await download).suggestedFilename()).toBe(cvFilePath.split("/").at(-1));
});

test("El Trace conserva interacción y no mide el rail lejos del viewport", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Navegación principal", exact: true });
  await nav.getByRole("link", { name: "Proyectos" }).click();
  await expect(nav.getByRole("link", { name: "Proyectos" })).toHaveAttribute("aria-current", "location");
  const reads = await page.evaluate(async () => {
    const rail = document.querySelector<HTMLElement>(".trace-scroller")!;
    const measure = rail.getBoundingClientRect.bind(rail);
    let count = 0;
    rail.getBoundingClientRect = () => { count++; return measure(); };
    const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    for (const top of [0, 250, 500, 750]) {
      window.scrollTo({ top, behavior: "instant" });
      await frame();
    }
    rail.getBoundingClientRect = measure;
    return count;
  });
  expect(reads).toBe(0);
  await nav.getByRole("link", { name: "Cómo trabajo" }).click();
  const stages = page.getByRole("navigation", { name: "Etapas del proceso de ingeniería" });
  await expect(stages.getByRole("button")).toHaveCount(5);
  const last = stages.getByRole("button").last();
  await last.click();
  await expect(last).toHaveAttribute("aria-current", "step");
  await expect(page.getByRole("button", { name: "Etapa siguiente" })).toBeDisabled();
  await page.getByRole("button", { name: "Etapa anterior" }).click();
  await expect(stages.getByRole("button").nth(3)).toHaveAttribute("aria-current", "step");
  await page.getByRole("link", { name: "Saltar al contacto" }).click();
  await expect(page).toHaveURL(/#contact$/);
});

test("Las portadas eligen una variante próxima al tamaño visible", async ({ page }) => {
  await page.setViewportSize({ width: 1089, height: 900 });
  await page.goto("/");
  const cover = page.getByRole("img", { name: /Interfaz del asistente Android/ });
  await cover.scrollIntoViewIfNeeded();
  const result = await cover.evaluate(async (image: HTMLImageElement) => {
    await image.decode();
    return { width: image.getBoundingClientRect().width, requested: Number(new URL(image.currentSrc).searchParams.get("w")), dpr: devicePixelRatio };
  });
  expect(result.requested).toBeGreaterThanOrEqual(Math.ceil(result.width * result.dpr));
  expect(result.requested).toBeLessThanOrEqual(512);
  await expect(cover).toHaveAttribute("loading", "lazy");
  await expect(cover).toHaveAttribute("width", "1600");
  await expect(cover).toHaveAttribute("height", "900");
});

test("Navegación sin subrayado, chips no accionables y cierre diferenciado en ambos temas", async ({ page }) => {
  await page.goto("/#skills");
  const navLink = page.getByRole("navigation", { name: "Navegación principal", exact: true }).getByRole("link", { name: "Habilidades" });
  await expect(navLink).toHaveAttribute("aria-current", "location");
  await expect(navLink).toHaveCSS("text-decoration-line", "none");
  await navLink.focus();
  await expect(navLink).toHaveCSS("outline-style", "solid");
  await expect(page.locator("#inicio [data-slot='button']").first()).toHaveCSS("text-decoration-line", "none");
  await expect(page.getByRole("link", { name: "Saltar al contacto" })).toHaveCSS("text-decoration-line", "underline");

  for (const theme of [
    { name: "dark", trace: "rgb(16, 29, 44)" },
    { name: "light", trace: "rgb(238, 243, 246)" },
  ]) {
    if (theme.name === "light") {
      await page.getByRole("button", { name: "Cambiar a tema claro" }).click();
      await expect(page.locator("html")).toHaveClass(/light/);
    }
    const chip = page.locator("#skills .tag-chip").filter({ hasText: /^VBA$/ });
    // Compare rendered sRGB values rather than CSS color-space serialization.
    const readColors = () => chip.evaluate((node) => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1;
      const context = canvas.getContext("2d")!;
      const rgba = (color: string) => {
        context.clearRect(0, 0, 1, 1);
        context.fillStyle = color;
        context.fillRect(0, 0, 1, 1);
        return Array.from(context.getImageData(0, 0, 1, 1).data);
      };
      const style = getComputedStyle(node);
      return {
        color: rgba(style.color),
        background: rgba(style.backgroundColor),
        border: rgba(style.borderTopColor),
        foreground: rgba(style.getPropertyValue("--foreground").trim()),
        signal: rgba(style.getPropertyValue("--signal").trim()),
      };
    });
    const before = await readColors();
    await chip.hover();
    await expect.poll(async () => (await readColors()).color).toEqual(before.foreground);
    const hovered = await readColors();
    expect(hovered.border).not.toEqual(before.border);
    expect(hovered.border).not.toEqual(before.signal);
    expect(hovered.background).not.toEqual(before.background);
    // WCAG relative luminance: verify contrast in the actual hover state too.
    const luminance = (rgba: number[]) => rgba.slice(0, 3)
      .map((channel) => channel / 255)
      .map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
      .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
    const [darker, lighter] = [luminance(hovered.color), luminance(hovered.background)].sort((a, b) => a - b);
    expect((lighter + 0.05) / (darker + 0.05)).toBeGreaterThanOrEqual(4.5);
    await expect(chip).toHaveCSS("cursor", "default");
    await expect(chip).toHaveCSS("translate", "none");
    await expect(chip).toHaveCSS("transform", "none");
    expect(await chip.evaluate((node: HTMLElement) => ({ tag: node.tagName, tabIndex: node.tabIndex }))).toEqual({ tag: "SPAN", tabIndex: -1 });
    await page.mouse.move(0, 0);
    await expect.poll(readColors).toEqual(before);

    await expect(page.locator(".landing-band-trace")).toHaveCSS("background-color", theme.trace);
    await expect(page.locator("#contact")).toHaveCSS("background-color", "rgb(3, 7, 17)");
    await expect(page.locator("footer")).toHaveCSS("background-color", "rgb(3, 7, 17)");
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("#skills .tag-chip").first()).toHaveCSS("transition-duration", "0s");
});

test.describe("Móvil", () => {
  test.use({ viewport: { width: 375, height: 812 }, reducedMotion: "reduce" });

  test("Menú por teclado, tema y cierre oscuro", async ({ page }) => {
    await page.goto("/");
    // The initial dark-theme button is only useful after hydration.
    const toggle = page.getByRole("button", { name: "Cambiar a tema claro" });
    await toggle.click();
    await expect(page.locator("html")).toHaveClass(/light/);
    const menu = page.locator("header summary");
    await menu.focus();
    await menu.press("Enter");
    const links = page.getByRole("navigation", { name: "Navegación principal móvil" });
    await expect(links).toBeVisible();
    await links.getByRole("link", { name: "Experiencia" }).focus();
    await page.keyboard.press("Escape");
    await expect(links).toBeHidden();
    await expect(menu).toBeFocused();
    await menu.press("Enter");
    await links.getByRole("link", { name: "Contacto" }).press("Enter");
    await expect(page).toHaveURL(/#contact$/);
    await expect(links).toBeHidden();
    const background = await page.locator("#contact").evaluate((element) => getComputedStyle(element).getPropertyValue("--background").trim());
    expect(background).toBe("#030711");
    const contactLinks = page.locator("#contact a");
    await expect(contactLinks).toHaveCount(3);
    await expect(contactLinks.nth(0)).toHaveText(/Correo electrónico.*matiasabelperalta@gmail.com/);
    await expect(contactLinks.nth(0)).toHaveAttribute("href", "mailto:matiasabelperalta@gmail.com");
    await expect(contactLinks.nth(1)).toHaveText(/LinkedIn/);
    await expect(contactLinks.nth(1)).toHaveAttribute("href", "https://www.linkedin.com/in/matiasabelperalta/");
    await expect(contactLinks.nth(2)).toHaveText(/GitHub/);
    await expect(contactLinks.nth(2)).toHaveAttribute("href", "https://github.com/Zibete");
    for (const link of [contactLinks.nth(1), contactLinks.nth(2)]) {
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /\bnoopener\b/);
    }
    await expect(page.locator("#contact [download]")).toHaveCount(0);
    const footer = page.getByRole("contentinfo");
    const download = page.waitForEvent("download");
    await footer.getByRole("link", { name: "Descargar CV" }).click();
    expect((await download).suggestedFilename()).toBe(cvFilePath.split("/").at(-1));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    await page.getByRole("button", { name: "Cambiar a tema oscuro" }).click();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.setViewportSize({ width: 320, height: 812 });
    await page.locator("#contact").scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  });

  test("Trace estático y teclado no dependen de animaciones", async ({ page }) => {
    await page.goto("/#engineering-trace");
    await expect(page.locator(".trace-static article")).toHaveCount(5);
    for (const card of await page.locator(".trace-static article").all()) await expect(card).toBeVisible();
    await expect(page.locator(".trace-scroller")).toBeHidden();
    await expect(page.getByRole("link", { name: "Saltar al contacto" })).toBeVisible();
  });
});

test.describe("Sin JavaScript", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  test("Inicio y las cinco etapas mantienen acceso a contenido", async ({ page }) => {
    await page.goto("/#engineering-trace");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.locator(".trace-static article")).toHaveCount(5);
    for (const stage of await page.locator(".trace-static article").all()) await expect(stage).toBeVisible();
    await expect(page.locator(".trace-scroller")).toBeHidden();
    await page.getByRole("link", { name: "Saltar al contacto" }).click();
    await expect(page).toHaveURL(/#contact$/);
  });
});
