import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  const failures: string[] = []
  page.on("pageerror", (e) => failures.push(e.message))
  page.on("console", (e) => {
    if (e.type() === "error") failures.push(e.text())
  })
  await page.goto("/")
  await expect(page.locator("article")).toHaveCount(56)
  expect(failures).toEqual([])
})

test("glass, native gestures and keyboard selection", async ({ page }) => {
  const button = page.getByRole("button", { name: "Add new" })
  await expect(button.locator("filter")).toHaveCount(1)
  await button.click()
  await expect(button).toHaveCount(0)
  const toggle = page.getByRole("switch", { name: "Notifications" })
  await expect(toggle).toBeChecked()
  const { x, y, width, height } = (await toggle.boundingBox())!
  async function drag(delta: number) {
    await page.mouse.move(x + width - 18, y + height / 2)
    await page.mouse.down()
    await page.mouse.move(x + width - 18 + delta, y + height / 2, { steps: 8 })
    await page.mouse.up()
  }
  await drag(-8)
  await expect(toggle).toBeChecked()
  await drag(-69)
  await expect(toggle).not.toBeChecked()
  await toggle.press("Space")
  await expect(toggle).toBeChecked()
  const slider = page.getByRole("slider", { name: "Volume" })
  await slider.press("ArrowRight")
  await expect(slider).toHaveValue("63")
  await page.getByRole("radio", { name: "Week" }).press("ArrowRight")
  await expect(page.getByRole("radio", { name: "Month" })).toBeChecked()
  await page.getByRole("tab", { name: "Inbox" }).press("End")
  await expect(page.getByRole("tabpanel")).toHaveText("12 sent messages")
  const minimum = page.getByRole("slider", { name: "Lowest price" })
  await minimum.press("End")
  await expect(minimum).toHaveValue("75")
  await page.getByLabel("Verification code").fill("2x4675")
  await expect(page.getByLabel("Verification code")).toHaveValue("2467")
})

test("dropdown, dialog, command palette and accordion", async ({ page }) => {
  const actions = page.getByRole("button", { name: "Actions", exact: true })
  await actions.click()
  await expect(page.getByRole("menuitem", { name: "Copy" })).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(page.getByRole("button", { name: "Deleted" })).toBeFocused()
  const trigger = page.getByRole("button", { name: "Share", exact: true })
  await trigger.click()
  await expect(page.getByRole("dialog", { name: "Share project" })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
  await page.getByRole("button", { name: "Choose a city" }).click()
  const box = page.getByRole("dialog").getByRole("combobox")
  await box.fill("Par")
  await box.press("Enter")
  await expect(page.getByRole("button", { name: "Paris" })).toBeVisible()
  await page.getByText("Platform", { exact: true }).click()
  await expect(page.getByText("React on the web.")).toBeVisible()
  await page.getByText("Styling", { exact: true }).click()
  await expect(page.getByText("React on the web.")).not.toBeVisible()
})

test("documentation, search, installation templates, scene overrides and live code", async ({
  page,
  request,
}) => {
  await page.getByRole("button", { name: "Background", exact: true }).click()
  await page.getByRole("button", { name: "stars", exact: true }).click()
  await expect(page.locator(".kit-wallpaper")).toHaveCSS("background-image", /stars/)
  await page.getByRole("button", { name: "View code for Slider", exact: true }).click()
  await expect(page.getByRole("dialog").locator("code")).toContainText("@liquiduikit/react")
  await page.keyboard.press("Escape")
  await page.keyboard.press("Control+k")
  const search = page.getByRole("combobox", { name: "Search", exact: true })
  await search.fill("switch")
  await search.press("Enter")
  await expect(page.locator("h1")).toHaveText("Switch")
  await expect(page.locator(".kit-api")).toContainText("onCheckedChange")
  await page.getByText("Open in Playground").click()
  await expect(page.getByRole("combobox", { name: "Component" })).toHaveText("Switch")
  await page.getByRole("slider", { name: /Refraction/ }).press("Home")
  await expect(page.locator("code")).toContainText("refraction={0}")
  await expect(page.locator(".kit-scene filter")).toHaveCount(0)
  await page.getByRole("link", { name: "Installation" }).click()
  for (const name of ["Next.js", "Vite", "TanStack Start", "Laravel", "React Router", "Astro"]) {
    await page.getByRole("button", { name }).click()
    await expect(page.locator(".kit-prose h2").last()).toContainText(name)
  }
  const archive = await request.get((await page.locator("a[download]").getAttribute("href"))!)
  expect((await archive.body()).subarray(0, 2).toString("hex")).toBe("1f8b")
})

test("the gallery and navigation use glass over a shared wallpaper with optional photo previews", async ({
  page,
}) => {
  const back = page.getByRole("button", { name: "Background", exact: true })
  const wallpaper = page.locator(".kit-wallpaper")
  await expect(wallpaper).toHaveCSS("background-image", /alpine/)
  for (const surface of [".kit-top nav", ".kit-sidebar", ".kit-tile"]) {
    const lens = page.locator(surface).first().locator(":scope > .lg-lens")
    await expect(lens).toHaveCSS("backdrop-filter", /blur\(/)
    await expect(lens.locator("feDisplacementMap")).toHaveCount(1)
  }
  const sample = page.locator("article .kit-scene").first()
  await expect(sample).toHaveCSS("background-image", "none")
  await back.click()
  await page.getByRole("button", { name: "Individual backgrounds" }).click()
  await expect(sample).toHaveCSS("background-image", /alps/)
  await back.click()
  await page.getByRole("button", { name: "stars" }).click()
  await page.reload()
  await expect(wallpaper).toHaveCSS("background-image", /stars/)
  await page.getByRole("button", { name: "List view" }).click()
  await expect(page.locator(".kit-grid")).toHaveAttribute("data-list", "true")
  await page.getByRole("link", { name: "Playground", exact: true }).click()
  const selector = page.getByRole("combobox", { name: "Component" })
  await selector.click()
  await page.getByRole("option", { name: "Slider", exact: true }).click()
  await expect(page.locator(".kit-bench [data-demo=slider]")).toBeVisible()
  await expect(selector).toHaveText("Slider")
})

test("mobile navigation, dark mode, reduced motion and responsive layout", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(page.locator(".lg-knob").first()).toHaveCSS("transition-duration", "0s")
  for (const width of [1460, 1180, 1024, 820, 660, 390, 320]) {
    await page.setViewportSize({ width, height: 820 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(
      await page
        .locator("article .kit-scene")
        .evaluateAll((nodes) =>
          nodes
            .filter((el) => el.scrollWidth > el.clientWidth + 1)
            .map((el) => el.getAttribute("data-demo")),
        ),
    ).toEqual([])
  }
  await page.getByRole("button", { name: "Toggle theme" }).click()
  await page.reload()
  await expect(page.locator(".kit")).toHaveAttribute("data-dark", "true")
  await page.getByRole("button", { name: "Menu", exact: true }).click()
  await page.getByRole("link", { name: "Theming" }).click()
  await expect(page.locator("h1")).toHaveText("Theming")
})

test("the lens distorts a patterned backdrop and responds to optical settings", async ({
  page,
}) => {
  await page.goto("/#playground/button")
  const target = page.locator(".kit-scene")
  await target.evaluate((el) => {
    el.style.backgroundImage = "repeating-linear-gradient(50deg,#222 0 6px,white 6px 12px)"
  })
  await page.getByRole("slider", { name: /Blur/ }).press("Home")
  await page.mouse.move(5, 5)
  await expect(target.locator("feDisplacementMap")).toHaveCount(1)
  const curved = await target.screenshot()
  await page.getByRole("slider", { name: /Refraction/ }).press("Home")
  await expect(target.locator("filter")).toHaveCount(0)
  expect(curved.equals(await target.screenshot())).toBe(false)
  const plain = await target.screenshot()
  await page.getByRole("slider", { name: /Tint/ }).press("End")
  expect(plain.equals(await target.screenshot())).toBe(false)
})

test("Select renders a glass list, selects by keyboard and submits and resets the native field", async ({
  page,
}) => {
  await page.goto("/#select")
  const field = page.getByRole("combobox", { name: "Location" })
  const menu = page.getByRole("listbox")
  const panel = page.locator(".lg-select-panel")
  const form = page.locator("[data-demo=select] form")
  const submitted = () => form.evaluate((el: HTMLFormElement) => new FormData(el).get("city"))
  const highlightMatchesRow = () =>
    menu.evaluate((list) => {
      const row = list.querySelector<HTMLElement>("[data-active=true]")!
      const offset = getComputedStyle(list, "::before").translate.split(" ")[1] ?? "0"
      return Math.abs(parseFloat(offset) - row.offsetTop) < 0.1
    })
  await field.click()
  await expect(menu).toBeVisible()
  await expect(menu.getByRole("option", { selected: true })).toHaveText("Kyoto")
  await expect.poll(highlightMatchesRow).toBe(true)
  await expect(panel.locator(".lg-lens")).toHaveCSS("backdrop-filter", /blur\(/)
  await expect(panel.locator("feDisplacementMap")).toHaveCount(1)
  await expect(panel).toHaveCSS("width", await field.evaluate((el) => getComputedStyle(el).width))
  await field.press("End")
  await expect(menu.locator("[data-active=true]")).toHaveText("Seattle")
  await expect.poll(highlightMatchesRow).toBe(true)
  await field.press("Escape")
  await expect(menu).toHaveCount(0)
  expect(await submitted()).toBe("Kyoto")
  await field.press("Space")
  await field.press("p")
  await field.press("Enter")
  await expect(field).toBeFocused()
  await expect(field).toHaveText("Paris")
  expect(await submitted()).toBe("Paris")
  await field.click()
  await menu.getByRole("option", { name: "Seattle" }).click()
  await expect(field).toHaveText("Seattle")
  expect(await submitted()).toBe("Seattle")
  await form.evaluate((el: HTMLFormElement) => el.reset())
  await expect(field).toHaveText("Kyoto")
  await field.click()
  await page.locator("h1").click()
  await expect(field).toHaveAttribute("aria-expanded", "false")
})

test("Select skips disabled options, opens above a low trigger and works inside a dialog", async ({
  page,
}) => {
  const field = page.getByRole("combobox", { name: "Location" })
  await field.evaluate((el) =>
    window.scrollBy(0, el.getBoundingClientRect().bottom - innerHeight + 30),
  )
  await page
    .locator(".lg-select select option")
    .last()
    .evaluate((el: HTMLOptionElement) => (el.disabled = true))
  await field.click()
  await expect(page.locator(".lg-select-panel")).toHaveAttribute("data-side", "top")
  await field.press("ArrowDown")
  await expect(page.getByRole("listbox").locator("[data-active=true]")).toHaveText("Paris")
  await field.press("Tab")
  await expect(page.getByRole("listbox")).toHaveCount(0)
  await page.getByRole("button", { name: "View code for Select", exact: true }).click()
  const dialog = page.getByRole("dialog")
  await dialog.getByRole("combobox", { name: "Location" }).click()
  await expect(dialog.getByRole("listbox")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("listbox")).not.toBeVisible()
})

test("Combobox aligns its glass list, filters suggestions and preserves custom text", async ({
  page,
}) => {
  await page.goto("/#combobox")
  const field = page.getByRole("combobox", { name: "City", exact: true })
  const menu = page.getByRole("listbox")
  const panel = page.locator(".lg-select-panel")
  const active = menu.locator("[data-active=true]")
  await field.click()
  await expect(field).not.toHaveAttribute("list")
  await expect(field).toHaveAttribute("aria-expanded", "true")
  await expect(menu.getByRole("option")).toHaveCount(5)
  await expect(panel.locator(".lg-lens")).toHaveCSS("backdrop-filter", /blur\(/)
  await expect(panel.locator("feDisplacementMap")).toHaveCount(1)
  const box = (await page.locator(".lg-combobox").boundingBox())!
  await expect.poll(async () => (await panel.boundingBox())?.width).toBeCloseTo(box.width, 0)
  expect((await panel.boundingBox())!.x).toBeCloseTo(box.x, 0)
  await field.fill("bA")
  await expect(menu.getByRole("option")).toHaveText(["Barcelona", "Bangkok"])
  await field.press("ArrowDown")
  await expect(active).toHaveText("Barcelona")
  await field.press("ArrowDown")
  await expect(active).toHaveText("Bangkok")
  await expect(field).toHaveAttribute("aria-activedescendant", (await active.getAttribute("id"))!)
  await field.press("Enter")
  await expect(field).toBeFocused()
  await expect(field).toHaveValue("Bangkok")
  await expect(menu).toHaveCount(0)
  await field.click()
  await expect(menu.getByRole("option", { selected: true })).toHaveText("Bangkok")
  await field.fill("Lis")
  await field.press("Escape")
  await expect(field).toHaveValue("Lis")
  await expect(menu).toHaveCount(0)
  await field.fill("杭州")
  await expect(field).toHaveAttribute("aria-expanded", "false")
  await field.press("Tab")
  await expect(field).toHaveValue("杭州")
})

test("Combobox arrow toggles all suggestions and a click updates the controlled input", async ({
  page,
}) => {
  const toggle = page.getByRole("button", { name: "Toggle suggestions" })
  const field = page.getByRole("combobox", { name: "City", exact: true })
  const menu = page.getByRole("listbox")
  await toggle.click()
  await expect(menu).toBeVisible()
  await toggle.click()
  await expect(menu).toHaveCount(0)
  await field.fill("Sydney")
  await toggle.click()
  await expect(menu.getByRole("option")).toHaveCount(5)
  await menu.getByRole("option", { name: "Amsterdam" }).click()
  await expect(field).toHaveValue("Amsterdam")
  await expect(menu).toHaveCount(0)
  await field.click()
  await page.locator("[data-demo=combobox]").click({ position: { x: 20, y: 20 } })
  await expect(menu).toHaveCount(0)
})

test("DatePicker uses a glass calendar, submits ISO dates and supports keyboard and reset", async ({
  page,
}) => {
  await page.goto("/#date-picker")
  const trigger = page.getByRole("button", { name: "Departure" })
  const calendar = page.getByRole("dialog", { name: "Choose date" })
  const form = page.locator("[data-demo=date-picker] form")
  const submitted = () => form.evaluate((el: HTMLFormElement) => new FormData(el).get("departure"))
  await trigger.press("Enter")
  await expect(calendar).toBeVisible()
  await expect(calendar.locator(".lg-lens")).toHaveCSS("backdrop-filter", /blur\(/)
  await expect(calendar.locator("feDisplacementMap")).toHaveCount(1)
  await expect(calendar.getByRole("gridcell", { selected: true })).toHaveText("18")
  await expect(calendar.getByRole("button", { name: /September 18,/ })).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("Enter")
  await expect(trigger).toBeFocused()
  expect(await submitted()).toBe("2026-09-19")
  await trigger.click()
  await page.keyboard.press("PageDown")
  await expect(calendar.getByRole("grid")).toHaveAccessibleName("October 2026")
  await page.keyboard.press("Escape")
  await expect(calendar).toHaveCount(0)
  expect(await submitted()).toBe("2026-09-19")
  await trigger.click()
  await calendar.getByRole("button", { name: "Clear" }).click()
  expect(await submitted()).toBe("")
  await trigger.click()
  const today = await page.evaluate(() => {
    const d = new Date()
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  })
  await calendar.getByRole("button", { name: "Today" }).click()
  expect(await submitted()).toBe(today)
  await form.evaluate((el: HTMLFormElement) => el.reset())
  await expect(trigger).toHaveText("09/18/2026")
  expect(await submitted()).toBe("2026-09-18")
})

test("DatePicker switches years and months on glass and selects a leap day above a low field", async ({
  page,
}) => {
  const trigger = page.getByRole("button", { name: "Departure" })
  await trigger.evaluate((el) =>
    window.scrollBy(0, el.getBoundingClientRect().bottom - innerHeight + 30),
  )
  await trigger.click()
  const calendar = page.locator(".lg-date-panel")
  await expect(calendar).toHaveAttribute("data-side", "top")
  const click = async (name: string | RegExp) =>
    calendar.getByRole("button", { name, exact: true }).click()
  await click("September 2026")
  await click("2026")
  await click("2024")
  await click("Feb")
  await click(/February 29, 2024/)
  await expect(trigger).toHaveText("02/29/2024")
  await trigger.click()
  await page.keyboard.press("Shift+PageDown")
  await expect(calendar.getByRole("button", { name: /February 28, 2025/ })).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(trigger).toHaveText("02/28/2025")
})

test("DatePicker enforces min, max and step and dismisses on outside click", async ({ page }) => {
  await page.goto("/#date-picker")
  await page.locator(".lg-date input").evaluate((field: HTMLInputElement) => {
    field.min = "2026-09-16"
    field.max = "2026-09-22"
    field.step = "2"
  })
  const trigger = page.getByRole("button", { name: "Departure" })
  const calendar = page.locator(".lg-date-panel")
  await trigger.click()
  for (const name of [
    "Next month",
    "Previous month",
    /September 15,/,
    /September 19,/,
    /September 23,/,
  ]) {
    await expect(calendar.getByRole("button", { name })).toBeDisabled()
  }
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("Enter")
  await expect(calendar).toBeVisible()
  await calendar.getByRole("button", { name: /September 22,/ }).click()
  await expect(trigger).toHaveText("09/22/2026")
  await trigger.click()
  await page.locator("h1").click()
  await expect(calendar).toHaveCount(0)
})

test("ColorPicker edits HEX and RGB, cancels drafts, submits and resets", async ({ page }) => {
  await page.goto("/#color-picker")
  const trigger = page.getByRole("button", { name: "Accent" })
  const panel = page.getByRole("dialog", { name: "Choose color" })
  const form = page.locator("[data-demo=color-picker] form")
  const submitted = () => form.evaluate((el: HTMLFormElement) => new FormData(el).get("accent"))
  const hex = panel.getByRole("textbox", { name: "HEX" })
  await trigger.click()
  await expect(panel.locator(".lg-lens")).toHaveCSS("backdrop-filter", /blur\(/)
  await expect(panel.locator("feDisplacementMap")).toHaveCount(1)
  await expect(hex).toHaveValue("#56BAFF")
  await expect(panel.getByRole("spinbutton", { name: "Red" })).toHaveValue("86")
  await hex.fill("#123456")
  await expect(trigger).toHaveText("#123456")
  await expect(panel.getByRole("spinbutton", { name: "Blue" })).toHaveValue("86")
  await hex.press("Escape")
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveText("#56BAFF")
  expect(await submitted()).toBe("#56baff")
  await trigger.press("Enter")
  await hex.fill("#f80")
  await hex.press("Tab")
  await expect(hex).toHaveValue("#FF8800")
  await panel.getByRole("spinbutton", { name: "Green" }).fill("64")
  await expect(hex).toHaveValue("#FF4000")
  await panel.getByRole("button", { name: "Done" }).click()
  await expect(panel).toHaveCount(0)
  expect(await submitted()).toBe("#ff4000")
  await form.evaluate((el: HTMLFormElement) => el.reset())
  await expect(trigger).toHaveText("#56BAFF")
  expect(await submitted()).toBe("#56baff")
})

test("ColorPicker captures drags, supports keyboard edits and dismisses on outside click", async ({
  page,
}) => {
  const trigger = page.getByRole("button", { name: "Accent" })
  await trigger.evaluate((el) =>
    window.scrollBy(0, el.getBoundingClientRect().bottom - innerHeight + 30),
  )
  await trigger.click()
  const panel = page.locator(".lg-color-panel")
  await expect(panel).toHaveAttribute("data-side", "top")
  const hue = panel.getByRole("slider", { name: "Hue" })
  await hue.press("Home")
  await expect(trigger).toHaveText("#FF5656")
  const area = panel.locator(".lg-color-area")
  await area.hover()
  const { x, y, width, height } = (await area.boundingBox())!
  await page.mouse.down()
  await page.mouse.move(x + width + 5, y - 5, { steps: 5 })
  await expect(trigger).toHaveText("#FF0000")
  await page.mouse.move(x + width + 5, y + height + 5, { steps: 4 })
  await page.mouse.up()
  await expect(trigger).toHaveText("#000000")
  await panel.getByRole("slider", { name: "Brightness" }).press("Shift+ArrowUp")
  await expect(trigger).toHaveText("#1A0000")
  await panel.getByRole("button", { name: "#B96CFF" }).click()
  await expect(trigger).toHaveText("#B96CFF")
  await page.locator("[data-demo=color-picker]").click({ position: { x: 20, y: 20 } })
  await expect(panel).toHaveCount(0)
  await expect(trigger).toHaveText("#B96CFF")
})

test("ColorPicker handles an EyeDropper result, cancellation and unsupported browsers", async ({
  page,
}) => {
  await page.goto("/#color-picker")
  await page.evaluate(() => {
    let calls = 0
    Object.defineProperty(window, "EyeDropper", {
      configurable: true,
      value: class {
        async open() {
          if (calls++) throw new DOMException("Cancelled", "AbortError")
          return { sRGBHex: "#abcdef" }
        }
      },
    })
  })
  const trigger = page.getByRole("button", { name: "Accent" })
  const sample = page.getByRole("button", { name: "Pick screen color" })
  await trigger.click()
  await sample.click()
  await expect(trigger).toHaveText("#ABCDEF")
  await sample.click()
  await expect(trigger).toHaveText("#ABCDEF")
  await page.keyboard.press("Escape")
  await page.evaluate(() => {
    Object.defineProperty(window, "EyeDropper", { value: undefined })
  })
  await trigger.click()
  await expect(sample).toHaveCount(0)
  const hex = page.getByRole("textbox", { name: "HEX" })
  await hex.fill("FAFAFA")
  await hex.press("Enter")
  await expect(trigger).toHaveText("#FAFAFA")
})

test("ScrollArea keeps both lenses fixed to their surfaces during native scroll and drag", async ({
  page,
}) => {
  await page.goto("/#scroll-area")
  const view = page.getByRole("region", { name: "Cities" })
  const panel = page.locator(".lg-scroll > .lg-lens")
  const rail = view.locator('[data-axis="y"]')
  const thumb = rail.locator(".lg-scroll-thumb")
  const position = () => view.evaluate((el) => el.scrollTop)
  await expect(view).toHaveCSS("scrollbar-width", "none")
  await expect(panel).toBeVisible()
  await expect(thumb.locator(".lg-lens")).toHaveCSS("backdrop-filter", /blur/)
  await expect(view.locator('[data-axis="x"]')).toBeHidden()
  await thumb.hover()
  const frame = await panel.boundingBox()
  const top = (await thumb.boundingBox())!.y
  const bottom = await view.evaluate((el) => el.scrollHeight - el.clientHeight)
  await page.mouse.wheel(0, 24)
  await expect.poll(position).toBeGreaterThan(0)
  await view.press("End")
  await expect.poll(position).toBe(bottom)
  expect(await panel.boundingBox()).toEqual(frame)
  const end = (await thumb.boundingBox())!
  expect(end.y).toBeGreaterThan(top)
  await page.mouse.move(end.x + end.width / 2, end.y + 6)
  await page.mouse.down()
  await page.mouse.move(end.x + 60, top, { steps: 5 })
  await page.mouse.up()
  await expect.poll(position).toBe(0)
  const bounds = (await rail.boundingBox())!
  await rail.click({ position: { x: 10, y: bounds.height - 3 } })
  await expect.poll(position).toBe(bottom)
  await view.press("Home")
  await expect.poll(position).toBe(0)
  await page.emulateMedia({ forcedColors: "active" })
  await expect(rail).toBeHidden()
  await expect(view).not.toHaveCSS("scrollbar-width", "none")
})

test("ScrollArea tracks content changes, horizontal overflow and resizing", async ({ page }) => {
  await page.goto("/#scroll-area")
  const view = page.getByRole("region", { name: "Cities" })
  const panel = page.locator(".lg-scroll")
  const rail = view.locator('[data-axis="x"]')
  await expect(view.locator('[data-axis="y"]')).toBeVisible()
  await panel.evaluate((el) => {
    el.style.maxHeight = "280px"
  })
  await expect(view.locator("[data-overflow]")).toHaveCount(0)
  const first = view.getByText("Paris")
  await first.evaluate((el) => {
    el.style.width = "600px"
  })
  await expect(rail).toBeVisible()
  const rect = (await rail.boundingBox())!
  await rail.click({ position: { x: rect.width - 4, y: 10 } })
  await expect
    .poll(() => view.evaluate((el) => el.scrollLeft + el.clientWidth - el.scrollWidth))
    .toBe(0)
  await expect.poll(async () => (await rail.boundingBox())!.x).toBeCloseTo(rect.x)
  await first.evaluate((el) => {
    el.style.width = ""
  })
  await expect(rail).toBeHidden()
})

test.describe("mobile glass controls", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 375, height: 812 } })
  test("ScrollArea supports a touch drag on the thumb and a native swipe on the list", async ({
    page,
  }) => {
    await page.goto("/#scroll-area")
    const view = page.getByRole("region", { name: "Cities" })
    const thumb = view.locator('[data-axis="y"] .lg-scroll-thumb')
    await expect(thumb).toBeInViewport()
    const cdp = await page.context().newCDPSession(page)
    const { x, y } = (await thumb.boundingBox())!
    const position = () => view.evaluate((el) => el.scrollTop)
    async function swipe(x: number, y: number) {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] })
      for (let i = 1; i <= 6; i++)
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [{ x, y: y + i * 10 }],
        })
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
    }
    await swipe(x + 3, y + 10)
    const limit = await view.evaluate((el) => el.scrollHeight - el.clientHeight)
    await expect.poll(position).toBe(limit)
    await swipe(x - 80, y + 10)
    await expect.poll(position).toBeLessThan(limit)
  })
  test("ColorPicker fits the viewport and supports touch selection", async ({ page }) => {
    await page.goto("/#color-picker")
    await page.getByRole("button", { name: "简体中文" }).tap()
    const trigger = page.getByRole("button", { name: "Accent" })
    await trigger.tap()
    const panel = page.getByRole("dialog", { name: "选择颜色" })
    await expect(panel).toBeInViewport({ ratio: 1 })
    await panel.locator(".lg-color-area").tap()
    await expect(trigger).not.toHaveText("#56BAFF")
    await panel.getByRole("button", { name: "#FF5263" }).tap()
    await panel.getByRole("button", { name: "完成" }).tap()
    await expect(trigger).toHaveText("#FF5263")
    await expect(panel).toHaveCount(0)
  })
  test("DatePicker supports Chinese touch controls and fits a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 812 })
    await page.goto("/#date-picker")
    await page.getByRole("button", { name: "简体中文" }).tap()
    const trigger = page.getByRole("button", { name: "Departure" })
    await trigger.tap()
    const calendar = page.getByRole("dialog", { name: "选择日期" })
    await expect(calendar).toBeInViewport({ ratio: 1 })
    await expect(calendar.getByRole("columnheader")).toHaveText([
      "日",
      "一",
      "二",
      "三",
      "四",
      "五",
      "六",
    ])
    await calendar.getByRole("button", { name: "下个月" }).tap()
    await calendar.getByRole("button", { name: /10月8日/ }).tap()
    await expect(trigger).toHaveText("2026/10/08")
    await expect(calendar).toHaveCount(0)
  })
  test("Combobox fits the scene and allows touch selection", async ({ page }) => {
    await page.goto("/#combobox")
    const field = page.getByRole("combobox", { name: "City", exact: true })
    await field.tap()
    await expect(page.getByRole("listbox")).toBeInViewport({ ratio: 1 })
    await page.getByRole("option", { name: "Lisbon" }).tap()
    await expect(field).toHaveValue("Lisbon")
    await expect(page.getByRole("listbox")).toHaveCount(0)
  })
  test("fits the preview and supports touch selection", async ({ page }) => {
    await page.goto("/#select")
    const field = page.getByRole("combobox", { name: "Location" })
    await field.tap()
    await expect(page.getByRole("listbox")).toBeInViewport({ ratio: 1 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375)
    await page.getByRole("option", { name: "Paris" }).tap()
    await expect(field).toHaveText("Paris")
  })
})

test("kit paths pin the finish and keep deep links through navigation", async ({ page }) => {
  await page.evaluate(() => localStorage.setItem("kit-finish", "clear"))
  await page.goto("/kit/frosted?from=share#select")
  const toggle = page.locator(".kit-finish")
  await expect(page.locator("h1")).toHaveText("Select")
  await expect(toggle).toHaveAttribute("aria-pressed", "true")
  await expect(page).toHaveTitle(/Select · Frosted/)
  await toggle.click()
  await expect(page).toHaveURL(/\/kit\?from=share#select$/)
  await expect(page.locator(".kit")).toHaveAttribute("data-finish", "clear")
  await page.goBack()
  await expect(toggle).toHaveAttribute("aria-pressed", "true")
  await page.reload()
  await expect(page.locator(".kit-detail .lg-select > .lg-frosted")).toBeVisible()
  await page.evaluate(() => localStorage.setItem("kit-finish", "frosted"))
  await page.goto("/kit")
  await expect(toggle).toHaveAttribute("aria-pressed", "false")
  await toggle.click()
  await expect(page).toHaveURL(/\/kit\/frosted$/)
  await expect(page.locator(".kit-frost-sample")).toBeVisible()
})

test("frosted material follows the gallery, popups and copied examples independently of dark mode", async ({
  page,
}) => {
  const frost = page.getByRole("button", { name: "Frosted", exact: true })
  await frost.click()
  await expect(page.locator(".kit-frost-sample .lg-frosted")).toBeVisible()
  await page.reload()
  await expect(frost).toHaveAttribute("aria-pressed", "true")
  for (const selector of [".lg-select", ".lg-date", ".lg-color"]) {
    const entry = page.locator("article " + selector).first()
    await expect(entry.locator(":scope > .lg-frosted")).toBeVisible()
    await entry.locator("button").first().click()
    const lens = page.locator(".lg-floating > .lg-frosted")
    await expect(lens).toBeVisible()
    await page.keyboard.press("Escape")
  }
  await page.getByRole("button", { name: "Toggle theme" }).click()
  await expect(page.locator(".kit")).toHaveAttribute("data-dark", "true")
  await page.getByRole("button", { name: "View code for Button", exact: true }).click()
  await expect(page.getByRole("dialog").locator("code")).toContainText('finish="frosted"')
  await page.keyboard.press("Escape")
  await frost.click()
  await expect(page.locator(".lg-frosted")).toHaveCount(0)
  await expect(page.locator(".kit")).toHaveAttribute("data-dark", "true")
})
