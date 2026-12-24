import { expect, test } from "@playwright/test"

test("charts share the kit material, keyboard inspection, legend and code preview", async ({
  page,
}) => {
  const errors: string[] = []
  page.on("pageerror", (e) => errors.push(e.message))
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text())
  })
  await page.goto("/kit")
  await page.locator(".kit-top").getByRole("link", { name: "Charts", exact: true }).click()
  await expect(page.locator(".kit-analytics .lg-plot")).toHaveCount(6)
  await expect(page.locator(".kit-analytics .lg-metric")).toHaveCount(3)
  const area = page.locator('[data-chart="area-chart"]')
  const plot = area.getByRole("slider")
  await expect(area.locator(".lg-chart > .lg-lens")).toHaveCSS("backdrop-filter", /blur/)
  await plot.focus()
  await plot.press("Home")
  await expect(area.locator(".lg-chart-tip")).toContainText("Jan")
  await plot.press("ArrowRight")
  await expect(plot).toHaveAttribute("aria-valuetext", /Feb, Desktop 1960, Mobile 1150/)
  await plot.press("End")
  await expect(area.locator(".lg-chart-tip")).toContainText("3520")
  await plot.press("Escape")
  await expect(area.locator(".lg-chart-tip")).toHaveCount(0)
  const desktop = area.getByRole("button", { name: "Desktop" })
  await desktop.click()
  await expect(area.locator(".lg-chart-series")).toHaveCount(1)
  await expect(area.getByRole("button", { name: "Mobile" })).toBeDisabled()
  await desktop.click()
  await expect(area.locator(".lg-chart-series")).toHaveCount(2)
  await page.locator(".kit-finish").click()
  await expect(page).toHaveURL(/\/kit\/frosted#charts$/)
  for (const graph of await page.locator(".lg-plot").all()) {
    await graph.hover()
    await expect(graph.locator(".lg-chart-tip > .lg-frosted")).toBeVisible()
    await graph.press("End")
    await expect(graph).toHaveAttribute(
      "aria-valuenow",
      (await graph.getAttribute("aria-valuemax"))!,
    )
  }
  await page.getByRole("button", { name: "View code for Area Chart" }).click()
  await expect(page.getByRole("dialog").locator("code")).toContainText('finish="frosted"')
  await page.keyboard.press("Escape")
  await area.getByRole("link", { name: "Area Chart" }).click()
  await expect(page.locator(".kit-api")).toContainText("ChartSeries")
  await page.getByRole("link", { name: "Use Area Chart with AI Skill" }).click()
  await expect(page.locator(".kit-skill pre").last()).toContainText("AreaChart")
  expect(errors).toEqual([])
})

test.describe("touch charts", () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 810 }, reducedMotion: "reduce" })
  test("each chart fits small screens and reports tapped data", async ({ page }) => {
    await page.goto("/kit/frosted#charts")
    await page.getByRole("button", { name: "简体中文" }).click()
    const area = page.locator('[data-chart="area-chart"]')
    await expect(area).toContainText("访问趋势")
    await expect(page.locator(".kit-analytics .lg-plot")).toHaveCount(6)
    for (const plot of await page.locator(".kit-analytics .lg-plot").all()) {
      await plot.tap({ position: { x: 70, y: 75 } })
      await expect(plot.locator(".lg-chart-tip")).toBeVisible()
      await expect(plot.locator(".lg-chart-series").first()).toHaveCSS("animation-name", "none")
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
    await page.getByRole("button", { name: "Menu", exact: true }).click()
    await page.getByRole("link", { name: "全部组件 65", exact: true }).click()
    await expect(page.locator(".kit-grid article")).toHaveCount(65)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  })
})
