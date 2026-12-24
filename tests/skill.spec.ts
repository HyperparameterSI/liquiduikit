import { expect, test } from "@playwright/test"
import { readFile } from "node:fs/promises"

test("Skill guide downloads the bundle and copies tool-specific commands and prompts", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/kit")
  await page.locator(".kit-top .kit-nav-skill").click()
  await expect(page).toHaveURL(/\/kit#skill$/)
  const panel = page.locator(".kit-skill")
  const command = panel.locator("code").first()
  const prompt = panel.locator("code").last()
  await expect(prompt).toContainText("$liquid-ui-kit")
  await expect(prompt).toContainText('finish="clear"')
  await expect(command).toContainText(".agents/skills")
  const download = page.waitForEvent("download")
  await panel.getByRole("link", { name: "Download Skill ZIP" }).click()
  const file = await download
  expect(file.suggestedFilename()).toBe("liquid-ui-kit-skill.zip")
  expect(
    (await readFile(await file.path())).equals(
      await readFile("public/" + file.suggestedFilename()),
    ),
  ).toBe(true)
  for (const [name, path] of [
    ["Claude Code", ".claude/skills"],
    ["Cursor", ".cursor/skills"],
    ["Codex", ".agents/skills"],
  ]) {
    await panel.getByRole("button", { name, exact: true }).click()
    await expect(command).toContainText(path)
    await expect(prompt).toContainText((name === "Codex" ? "$" : "/") + "liquid-ui-kit")
    await expect(panel.locator(".kit-skill-manual code")).toHaveText(path + "/")
  }
  await panel.getByRole("button", { name: "Windows" }).click()
  await expect(command).toContainText("Expand-Archive")
  await panel.getByRole("button", { name: "macOS / Linux" }).click()
  await expect(command).toContainText("unzip -n")
  await panel.getByRole("button", { name: "Copy command" }).click()
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe(await command.textContent())
  const city = panel.locator(".kit-scene").getByRole("combobox")
  await city.click()
  await page.getByRole("option", { name: "Seattle" }).click()
  await expect(city).toHaveText("Seattle")
  const picker = panel.getByRole("combobox", { name: "Component", exact: true })
  await picker.click()
  await page.getByRole("option", { name: "Date Picker", exact: true }).click()
  await expect(panel.locator("[data-demo=date-picker]")).toBeVisible()
  await page.locator(".kit-finish").click()
  await expect(prompt).toContainText('finish="frosted"')
  await expect(prompt).toContainText("DatePicker")
  await panel.getByRole("button", { name: "Copy prompt" }).click()
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe(await prompt.textContent())
  await panel.getByRole("link", { name: "View API" }).click()
  await page.getByRole("link", { name: "Use Date Picker with AI Skill" }).click()
  await expect(page).toHaveURL(/\/kit\/frosted#skill\/date-picker$/)
  await page.reload()
  await expect(picker).toHaveText("Date Picker")
})

test("Skill guide can be found by search and works in the mobile Chinese gallery", async ({
  page,
}) => {
  await page.goto("/kit/frosted")
  await page.keyboard.press("Control+k")
  await page.getByRole("combobox", { name: "Search", exact: true }).fill("codex")
  await page.getByRole("option", { name: "AI Skill" }).click()
  await page.getByRole("button", { name: "简体中文" }).click()
  await expect(page.locator("h1")).toHaveText("AI 技能")
  await expect(page.locator(".kit-skill pre").last()).toContainText("城市")
  for (const width of [1360, 1121, 960, 821, 390, 320]) {
    await page.setViewportSize({ width, height: 840 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(
      await page
        .locator(".kit-skill button, .kit-skill pre")
        .evaluateAll((nodes) =>
          nodes.filter((n) => n.scrollWidth > n.clientWidth + 1).map((n) => n.textContent),
        ),
    ).toEqual([])
  }
  await page.getByRole("button", { name: "Menu", exact: true }).click()
  await page.getByRole("link", { name: "全部组件" }).click()
  await page.getByRole("button", { name: "Menu", exact: true }).click()
  await page.getByRole("link", { name: "AI 技能", exact: true }).click()
  await expect(page.getByRole("button", { name: "复制提示词" })).toBeVisible()
})
