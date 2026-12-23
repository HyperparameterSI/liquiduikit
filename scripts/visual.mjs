import { chromium } from "@playwright/test"
const browser = await chromium.launch({ channel: "chrome" })
try {
  const page = await browser.newPage()
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") console.log(m.text().slice(0, 300))
  })
  page.on("pageerror", (e) => console.log(e.message))
  for (const width of process.argv.slice(3).map(Number).length
    ? process.argv.slice(3).map(Number)
    : [1440, 1280, 390]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 960 })
    await page.goto(process.argv[2] || "http://127.0.0.1:5198/", { waitUntil: "networkidle" })
    await page.waitForTimeout(350)
    await page.locator(".kit h1").waitFor({ timeout: 5000 })
    await page.screenshot({ path: "/tmp/kit-" + width + ".png" })
  }
} finally {
  await browser.close()
}
