import { expect, test } from "@playwright/test"

test("old addresses redirect and unknown ones are not found", async ({ page, request }) => {
  for (const [from, to] of [
    ["/join-waitlist", "/founding-members"],
    ["/request-demo", "/demo"],
    ["/privacy", "/legal/privacy-policy"],
  ]) {
    await page.goto(from)
    expect(new URL(page.url()).pathname).toBe(to)
  }
  expect((await request.get("/no-such-page")).status()).toBe(404)
  expect((await request.get("/og/no-such-page")).status()).toBe(404)
})

test("title and description are in the head", async ({ request }) => {
  for (const route of ["/", "/solicitors", "/find-legal-help"]) {
    const html = await (await request.get(route)).text()
    const head = html.slice(0, html.indexOf("</head>"))
    expect(head).toContain("<title>")
    expect(head).toContain('name="description"')
  }
})

test("the mobile menu opens, closes with Escape and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "the menu button only shows on small screens")
  await page.goto("/")
  await page.getByRole("button", { name: "Reject all" }).click()
  const menu = page.getByRole("dialog", { name: "Menu" })
  await page.getByRole("button", { name: "Open menu" }).click()
  // Focus moves into the menu and the page behind cannot be reached.
  await expect(menu.locator(":focus")).toHaveCount(1)
  await page.keyboard.press("Escape")
  await expect(menu).toBeHidden()
  await page.getByRole("button", { name: "Open menu" }).click()
  await page.locator("#mobile-menu").getByRole("link", { name: "Barristers" }).click()
  await expect(page).toHaveURL(/\/barristers$/)
  await expect(page.locator("#mobile-menu")).toBeHidden()
})

test("no analytics before consent, and the choice is remembered", async ({ page }) => {
  const analytics: string[] = []
  page.on("request", (request) => {
    if (/googletagmanager|google-analytics/.test(request.url())) analytics.push(request.url())
  })
  await page.goto("/")
  const banner = page.getByRole("region", { name: "Cookies" })
  await expect(banner).toBeVisible()
  await banner.getByRole("button", { name: "Reject all" }).click()
  await expect(banner).toBeHidden()
  await page.reload()
  await expect(banner).toBeHidden()

  await page.getByRole("button", { name: "Cookie settings" }).click()
  await expect(banner).toBeVisible()
  await expect(banner.getByRole("checkbox", { name: /Analytics/ })).not.toBeChecked()
  expect(analytics).toEqual([])
})

test("the contact form validates, and keeps what was typed if sending fails", async ({ page }) => {
  await page.goto("/contact")
  await page.getByRole("button", { name: "Reject all" }).click()
  const form = page.locator("#contact-form")
  const send = form.getByRole("button", { name: "Send message" })

  await send.click()
  await expect(form.getByRole("alert")).toBeHidden()

  await form.getByLabel("Full name").fill("Test Person")
  await form.getByLabel("Email").fill("test@example.com")
  await form.getByLabel("Topic").selectOption("support")
  await form.getByLabel("Message", { exact: true }).fill("Hello")
  await form.getByLabel(/I agree/).check()
  await send.click()

  // There is no CMS in tests, so the form reports that it is not open.
  await expect(form.getByRole("alert")).toContainText("not open yet")
  await expect(form.getByLabel("Full name")).toHaveValue("Test Person")
})
