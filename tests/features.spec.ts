import AxeBuilder from "@axe-core/playwright"
import { expect, type Page, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  // The cookie banner has its own tests; keep it out of the way here.
  await page.addInitScript(() =>
    window.localStorage.setItem("jurii-consent-v1", '{"analytics":false}'),
  )
})

async function accessibilityProblems(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .analyze()
  return results.violations.map(
    (v) =>
      `${v.id}: ${v.nodes
        .map((n) => n.target.join(" "))
        .slice(0, 4)
        .join(", ")}`,
  )
}

test("blog search and categories narrow the list", async ({ page }) => {
  await page.goto("/blog")
  const titles = page.locator("main h2")
  await expect(titles).toHaveCount(4)
  expect(await accessibilityProblems(page)).toEqual([])

  await page.getByRole("searchbox", { name: "Search articles" }).fill("instruction")
  await expect(titles).toHaveText(["Writing a better instruction"])

  await page.getByRole("searchbox", { name: "Search articles" }).fill("zzzz")
  await expect(page.getByText("No articles match your search.")).toBeVisible()

  await page.getByRole("searchbox", { name: "Search articles" }).fill("")
  await page.getByRole("button", { name: "Students" }).click()
  await expect(titles).toHaveText(["Profiles for students"])
})

test("an article has an author, cover, contents, share links and more reading", async ({
  page,
}) => {
  await page.goto("/blog/starting-narrow")
  await expect(page.locator("h1")).toHaveText("Why we are starting narrow")
  await expect(page.getByText("The Jurii team")).toBeVisible()
  await expect(page.getByText("11 December 2026")).toBeVisible()
  await expect(page.getByRole("link", { name: "LinkedIn" }).first()).toHaveAttribute(
    "href",
    /starting-narrow/,
  )
  await expect(page.getByRole("button", { name: "Copy link" })).toBeVisible()
  await page
    .getByRole("navigation", { name: "On this page" })
    .getByRole("link", { name: "What comes next" })
    .click()
  await expect(page).toHaveURL(/#section-h2$/)
  // Same category first, and never the article being read.
  const more = page.locator("main h3")
  await expect(more).toHaveCount(3)
  await expect(more.first()).toHaveText("Writing a better instruction")
  expect(await accessibilityProblems(page)).toEqual([])
})

test("FAQ search filters the questions", async ({ page }) => {
  await page.goto("/faq")
  const questions = page.locator("main summary")
  const all = await questions.count()
  await page.getByRole("searchbox", { name: "Search questions" }).fill("law firm")
  await expect(page.getByText("Is Jurii a law firm?")).toBeVisible()
  expect(await questions.count()).toBeLessThan(all)
  await page.getByRole("searchbox", { name: "Search questions" }).fill("zzzz")
  await expect(page.getByText("No questions match your search.")).toBeVisible()
})

test("a legal document shows its version, contents and PDF button", async ({ page }) => {
  await page.addInitScript(() => {
    window.print = () => {
      document.body.dataset.printed = "yes"
    }
  })
  await page.goto("/legal/privacy-policy")
  await expect(page.getByRole("listitem").filter({ hasText: /^Version / })).toBeVisible()
  await expect(page.getByRole("navigation", { name: "Contents" })).toBeVisible()
  await page.getByRole("button", { name: "Download PDF" }).click()
  await expect(page.locator("body")).toHaveAttribute("data-printed", "yes")
})

test("sign in links to the app", async ({ page, isMobile }) => {
  await page.goto("/")
  if (isMobile) await page.getByRole("button", { name: "Open menu" }).click()
  await expect(page.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", /signin/)
})

test("without WebGL the network is a still drawing", async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = (() => null) as never
  })
  await page.goto("/founding-members")
  const art = page.locator('main div[aria-hidden="true"] > svg[viewBox="0 0 400 240"]')
  await art.first().scrollIntoViewIfNeeded()
  await expect(art.first()).toBeVisible()
})

test("other pages show the shared questions picked for them", async ({ page }) => {
  for (const [route, question] of [
    ["/", "What is Jurii?"],
    ["/solicitors", "Can I use Jurii alongside my case management system?"],
    ["/barristers", "Do I have to accept public access work?"],
    ["/firms-and-chambers", "Who owns our data?"],
    ["/founding-members", "What happens when the pilot ends?"],
  ]) {
    await page.goto(route)
    await expect(page.locator("main summary")).toHaveCount(4)
    await expect(page.locator("main summary").filter({ hasText: question })).toBeVisible()
  }
})

test("phones load the 3D network only after a touch or scroll", async ({ page, isMobile }) => {
  test.skip(!isMobile, "wider screens load it straight away")
  await page.goto("/founding-members")
  await page.waitForLoadState("networkidle")
  const canvas = page.locator("main canvas")
  await expect(canvas).toHaveCount(0)
  await page.mouse.wheel(0, 400)
  await expect(canvas).toHaveCount(1)
})
