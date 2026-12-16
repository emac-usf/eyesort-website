import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const citationText =
  "Snyder, B., Milligan, S., & Schotter, E. R. (2027). EyeSort: an EEGLAB-integrated toolbox for behaviorally informed event marking in EEG-EM co-registered reading data. Behavior Research Methods, 59, 7.";
const doiUrl = "https://link.springer.com/article/10.3758/s13428-026-03242-3";
const citationWithDoi = `${citationText} https://doi.org/10.3758/s13428-026-03242-3`;
const manualUrl =
  "https://github.com/emac-usf/EyeSort/releases/download/v1.0/EyeSort_Manual.pdf";

const routes = [
  "/",
  "/docs",
  "/docs/user-manual",
  "/docs/start-here/first-run",
  "/tutorials/quickstart",
  "/resources",
  "/papers",
  "/about",
];

for (const route of routes) {
  test(`${route} has one page title and no automated accessibility violations`, async ({ page }) => {
    await page.goto(route);

    await expect(page.locator("main")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveCount(1);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });
}

test("mobile primary navigation exposes all primary destinations and download", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith("mobile"), "Mobile-only navigation check");

  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Toggle navigation" });
  await expect(toggle).toBeVisible();
  await toggle.click();

  const navigation = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(navigation.getByRole("link", { name: "Documentation" })).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Tutorials" })).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Resources" })).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Papers" })).toBeVisible();
  await expect(navigation.getByRole("link", { name: "About" })).toBeVisible();
  await expect(navigation.getByRole("link", { name: /Download EyeSort/ })).toBeVisible();
});

for (const route of ["/papers", "/resources"]) {
  test(`${route} publishes the official EyeSort citation and DOI`, async ({ page }) => {
    await page.goto(route);

    await expect(page.getByText(citationText, { exact: true })).toBeVisible();
    const doiLink = page.getByRole("link", { name: /DOI/ });
    await expect(doiLink).toBeVisible();
    await expect(doiLink).toHaveAttribute("href", doiUrl);
  });

  test(`${route} copies the complete citation and DOI`, async ({ context, page }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto(route);

    await page.getByRole("button", { name: "Copy citation" }).click();

    await expect(page.getByRole("status").filter({ hasText: "Citation copied." })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(citationWithDoi);
  });
}

test("the citation stays visible when automatic copying is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: undefined });
  });
  await page.goto("/papers");
  await page.getByRole("button", { name: "Copy citation" }).press("Enter");

  await expect(page.getByRole("status").filter({ hasText: "Select and copy" })).toBeVisible();
  await expect(page.getByText(citationText, { exact: true })).toBeVisible();
});

test("the homepage, Resources, and Documentation offer direct links to the User Manual PDF", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("main").getByRole("link", { name: "Download User Manual (PDF)", exact: true })
  ).toHaveAttribute("href", manualUrl);

  await page.goto("/resources");
  await expect(
    page.getByRole("main").getByRole("link", { name: "Download EyeSort 1.0 User Manual (PDF)" })
  ).toHaveAttribute("href", manualUrl);

  await page.goto("/docs");
  await expect(
    page.getByRole("main").getByRole("link", { name: "Download the EyeSort 1.0 User Manual (PDF)" })
  ).toHaveAttribute("href", manualUrl);
});

test("the User Manual is easy to find in the documentation menu", async ({ page }, testInfo) => {
  await page.goto("/docs");

  if (testInfo.project.name.startsWith("mobile")) {
    await page.getByRole("button", { name: "Documentation menu" }).click();
  }

  const documentationNavigation = page.getByRole("navigation", {
    name: "Documentation navigation",
  });
  const documentationLinks = await documentationNavigation.getByRole("link").allTextContents();
  expect(documentationLinks.slice(0, 2)).toEqual(["Overview and Scope", "User Manual"]);

  await documentationNavigation.getByRole("link", { name: "User Manual", exact: true }).click();
  await expect(page).toHaveURL("/docs/user-manual");
  await expect(page.getByRole("heading", { name: "User Manual", level: 1 })).toBeVisible();
  await expect(
    page.getByRole("main").getByRole("link", { name: "Download the EyeSort 1.0 User Manual (PDF)" })
  ).toHaveAttribute("href", manualUrl);
});
