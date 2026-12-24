import { useRef } from "react"
import { useLayout } from "./utils.js"

// Keep the lens fixed while its contents scroll, including above a mobile keyboard.
export function useAnchoredPanel(
  anchor: HTMLElement,
  close: () => void,
  maxHeight = Infinity,
  preferredWidth?: number,
) {
  const panel = useRef<HTMLDivElement>(null)
  useLayout(() => {
    const box = panel.current!
    const rows = box.querySelector<HTMLElement>("[data-lg-scroll]")!
    const host = anchor.closest<HTMLElement>(".lg-entry") ?? anchor
    const viewport = window.visualViewport
    const theme = getComputedStyle(host)
    box.dir = theme.direction
    box.style.colorScheme = theme.colorScheme
    box.style.fontFamily = theme.fontFamily
    box.style.fontSize = theme.fontSize
    box.style.letterSpacing = theme.letterSpacing
    for (const key of [
      "--lg-frost-ink",
      "--lg-grain",
      "--lg-select-fill",
      "--lg-select-text",
      "--lg-color-fill",
      "--lg-color-text",
      "--lg-date-fill",
      "--lg-date-text",
      "--lg-blur",
      "--lg-tint",
    ]) {
      box.style.setProperty(key, theme.getPropertyValue(key))
    }
    function position() {
      const rect = host.getBoundingClientRect()
      const gap = 7,
        margin = 8
      const left = viewport?.offsetLeft ?? 0
      const right = left + (viewport?.width ?? window.innerWidth)
      const width = Math.min(preferredWidth ?? rect.width, right - left - 2 * margin)
      const x = rect.left + (rect.width - width) / 2
      const top = viewport?.offsetTop ?? 0
      const below = top + (viewport?.height ?? window.innerHeight) - rect.bottom - gap - margin,
        above = rect.top - top - gap - margin
      box.style.width = width + "px"
      const frame = box.offsetHeight - rows.offsetHeight
      const flip = below < Math.min(rows.scrollHeight + frame, maxHeight) && above > below
      box.dataset.side = flip ? "top" : "bottom"
      rows.style.maxHeight = Math.max(36, Math.min(maxHeight, flip ? above : below) - frame) + "px"
      box.style.left = Math.max(left + margin, Math.min(x, right - width - margin)) + "px"
      box.style.top = (flip ? rect.top - gap - box.offsetHeight : rect.bottom + gap) + "px"
    }
    function outside(event: Event) {
      if (!event.composedPath().includes(host) && !event.composedPath().includes(box)) close()
    }
    position()
    const observer = new ResizeObserver(position)
    observer.observe(host)
    observer.observe(rows)
    document.addEventListener("pointerdown", outside, true)
    document.addEventListener("focusin", outside, true)
    viewport?.addEventListener("resize", position)
    viewport?.addEventListener("scroll", position)
    window.addEventListener("resize", position)
    window.addEventListener("scroll", position, true)
    return () => {
      observer.disconnect()
      document.removeEventListener("pointerdown", outside, true)
      document.removeEventListener("focusin", outside, true)
      viewport?.removeEventListener("resize", position)
      viewport?.removeEventListener("scroll", position)
      window.removeEventListener("resize", position)
      window.removeEventListener("scroll", position, true)
    }
  }, [anchor, close, preferredWidth, maxHeight])

  return panel
}
