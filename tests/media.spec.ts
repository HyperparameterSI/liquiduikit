import { expect, test } from "@playwright/test"

test("media showcase controls real playback, seeking, captions and fullscreen", async ({
  page,
}) => {
  const errors: string[] = []
  page.on("pageerror", (e) => errors.push(e.message))
  await page.goto("/kit")
  await page.locator(".kit-top").getByRole("link", { name: "Media", exact: true }).click()
  const film = page.locator(".kit-media .lg-video")
  const song = page.locator(".kit-media .lg-audio")
  const video = film.locator("video")
  const audio = song.locator("audio")
  await expect(film.locator(".lg-video-bar > .lg-lens")).toBeVisible()
  await expect(video).toHaveJSProperty("controls", false)
  await expect(song.locator(".lg-times")).toContainText("0:54")
  await expect(film.locator(".lg-times")).toContainText("0:28")
  await film.getByRole("button", { name: "Mute", exact: true }).click()
  await expect(video).toHaveJSProperty("muted", true)
  await film.getByRole("button", { name: "Captions" }).click()
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.textTracks[0].cues?.length))
    .toBe(10)
  await film.getByRole("button", { name: "Play video" }).click()
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(0.1)
  await film.locator(".lg-rate").click()
  await film.getByRole("button", { name: "1.5×", exact: true }).click()
  await expect(video).toHaveJSProperty("playbackRate", 1.5)
  await film.getByRole("button", { name: "Fullscreen", exact: true }).click()
  await expect
    .poll(() => page.evaluate(() => document.fullscreenElement?.classList.contains("lg-video")))
    .toBe(true)
  await film.getByRole("button", { name: "Exit fullscreen" }).click()
  await expect.poll(() => page.evaluate(() => document.fullscreenElement)).toBeNull()
  await song.getByRole("button", { name: "Mute", exact: true }).click()
  await song.getByRole("button", { name: "Play", exact: true }).click()
  await expect(video).toHaveJSProperty("paused", true)
  await expect
    .poll(() => audio.evaluate((v: HTMLAudioElement) => v.currentTime))
    .toBeGreaterThan(0.1)
  await song.getByRole("button", { name: "Pause" }).click()
  await expect(audio).toHaveJSProperty("paused", true)
  const seek = song.getByRole("slider", { name: "Seek" })
  await seek.press("Home")
  await song.getByRole("button", { name: "Forward 10 seconds" }).click()
  await expect(audio).toHaveJSProperty("currentTime", 10)
  await seek.press("ArrowLeft")
  await expect(audio).toHaveJSProperty("currentTime", 5)
  await song.getByRole("button", { name: "Back 10 seconds" }).click()
  await expect(audio).toHaveJSProperty("currentTime", 0)
  await seek.click()
  await expect.poll(() => audio.evaluate((v: HTMLAudioElement) => v.currentTime)).toBeCloseTo(27, 0)
  const box = (await seek.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height / 2, { steps: 6 })
  await page.mouse.up()
  await expect
    .poll(() => audio.evaluate((a: HTMLAudioElement) => a.currentTime / a.duration))
    .toBeCloseTo(0.75, 1)
  await song.getByRole("button", { name: "Repeat" }).click()
  await expect(audio).toHaveJSProperty("loop", true)
  await song.getByRole("slider", { name: "Sound level" }).press("ArrowRight")
  await expect(audio).toHaveJSProperty("muted", false)
  await song.locator(".lg-rate").click()
  await page.keyboard.press("Escape")
  await expect(song.locator(".lg-rate")).toBeFocused()
  await page.getByRole("button", { name: "View code for Audio Player" }).click()
  await expect(page.getByRole("dialog").locator("code")).toContainText("waveform")
  await page.keyboard.press("Escape")
  await page.locator(".kit-media").getByRole("link", { name: "Video Player" }).click()
  await expect(page.locator(".kit-api")).toContainText("playsInline")
  expect(errors).toEqual([])
})

test("try a local file without uploading and restore the original waveform", async ({ page }) => {
  await page.goto("/kit#media")
  const audio = page.locator(".kit-media audio")
  const picker = page.locator('input[accept="audio/*"]')
  await picker.setInputFiles({
    name: "broken.m4a",
    mimeType: "audio/mp4",
    buffer: Buffer.from("invalid"),
  })
  await expect(page.getByRole("button", { name: "Media unavailable. Retry" })).toBeVisible()
  await picker.setInputFiles("public/media/afterglow.m4a")
  await expect(audio).toHaveAttribute("src", /^blob:/)
  await expect(page.locator(".lg-peaks")).toHaveCount(0)
  await expect(page.locator(".lg-audio .lg-times")).toContainText("0:54")
  const url = await audio.getAttribute("src")
  await page.getByRole("button", { name: "Restore sample" }).click()
  await expect(audio).toHaveAttribute("src", "/media/afterglow.m4a")
  await expect(page.locator(".lg-peaks")).toBeVisible()
  await expect
    .poll(() =>
      page.evaluate(
        async (src) =>
          fetch(src!).then(
            () => false,
            () => true,
          ),
        url,
      ),
    )
    .toBe(true)
})

test.describe("mobile players", () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 850 }, reducedMotion: "reduce" })
  test("frosted menus fit and respond to touch in Chinese", async ({ page }) => {
    await page.goto("/kit/frosted#media")
    await page.getByRole("button", { name: "简体中文" }).click()
    await expect(page.locator(".kit-media .lg-media")).toHaveCount(2)
    for (const player of await page.locator(".kit-media .lg-media").all()) {
      await player.getByRole("button", { name: /播放速度/ }).tap()
      await expect(player.locator(".lg-rates > .lg-frosted")).toBeVisible()
      await player.getByRole("button", { name: "2×", exact: true }).tap()
      await expect(player.locator("audio,video")).toHaveJSProperty("playbackRate", 2)
      await player.getByRole("slider", { name: "播放进度" }).tap()
      await expect
        .poll(() =>
          player
            .locator("audio,video")
            .evaluate((e: HTMLMediaElement) => e.currentTime / e.duration),
        )
        .toBeCloseTo(0.5, 1)
      expect(
        await player.locator(".lg-transport").evaluate((el) => el.scrollWidth - el.clientWidth),
      ).toBeLessThanOrEqual(1)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  })
})
