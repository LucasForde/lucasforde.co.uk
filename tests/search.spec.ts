import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false });

test("the free website audit can be opened directly and requested without scripts", async ({ page }) => {
  await page.goto("/#free-website-audit");
  await expect(page.locator('#website-improvements a[href="#free-website-audit"]')).toHaveCount(0);
  const audit = page.locator("#free-website-audit");
  await expect(audit.getByRole("heading", { name: "Free website audit" })).toBeInViewport();
  await expect(audit.getByRole("listitem")).toHaveCount(5);
  await expect(audit).toContainText("no obligation");
  const request = audit.getByRole("link", { name: "Request a free website audit" });
  const href = new URL((await request.getAttribute("href"))!);
  await expect(page.locator('#contact a[href^="mailto:"]')).toHaveAttribute("href", href.protocol + href.pathname);
  expect(href.searchParams.get("subject")).toBe("Free website audit");
});

test("the single page exposes its services and monthly hosting prices without scripts", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toBeInViewport();
  await expect(page.locator("body")).not.toHaveCSS("touch-action", "none");
  const canonical = "https://lucasforde.co.uk/";
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", canonical);
  const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)["@graph"];
  const services = graph.filter((node: { "@type": string }) => node["@type"] === "Service");
  expect(services).toHaveLength(4);
  for (const service of services) {
    const target = page.locator(new URL(service["@id"]).hash);
    await expect(target.getByRole("heading").first()).toHaveText(service.name);
    await expect(target).toContainText(service.description);
    expect(service.areaServed.name).toBe("United Kingdom");
  }

  const plans = services.flatMap((service: { offers?: unknown[] }) => service.offers ?? []);
  expect(plans).toHaveLength(3);
  for (const plan of plans) {
    const tier = page.locator(new URL(plan.url).hash).locator("..");
    await expect(tier.getByRole("heading")).toHaveText(plan.name);
    await expect(tier).toContainText(plan.description);
    await expect(tier.locator(".hosting-tier__price")).toHaveText(`£${plan.priceSpecification.price} / month`);
    expect(plan.priceSpecification.priceCurrency).toBe("GBP");
  }
});
