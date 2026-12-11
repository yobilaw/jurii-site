import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

const routes = [
  "/",
  "/solicitors",
  "/barristers",
  "/firms-and-chambers",
  "/find-legal-help",
  "/students",
  "/about",
  "/founding-members",
  "/demo",
  "/contact",
  "/blog",
  "/faq",
  "/legal",
  "/legal/privacy-policy",
  "/legal/terms-of-use",
  "/legal/professional-terms",
  "/legal/cookie-policy",
  "/legal/acceptable-use-policy",
  "/legal/complaints-procedure",
  "/legal/accessibility-statement",
  "/legal/security",
]

for (const route of routes) {
  test(`${route} renders and passes accessibility checks`, async ({ page }) => {
    const errors: string[] = []
    page.on("pageerror", (error) => errors.push(error.message))

    const response = await page.goto(route)
    expect(response?.status()).toBe(200)
    await expect(page.locator("h1")).toHaveCount(1)

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
      .analyze()
    const problems = results.violations.map(
      (v) =>
        `${v.id}: ${v.help} → ${v.nodes
          .map((n) => n.target.join(" "))
          .slice(0, 4)
          .join(", ")}`,
    )
    expect(problems).toEqual([])

    // Nothing should make the page scroll sideways.
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)
    expect(errors).toEqual([])
  })
}
