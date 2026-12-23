import { clamp } from "./utils.js"

export type HSV = { h: number; s: number; v: number }

export function normalizeHex(input: string) {
  const digits = input.trim().replace(/^#/, "").toLowerCase()
  if (/^[a-f0-9]{6}$/.test(digits)) return "#" + digits
  if (/^[a-f0-9]{3}$/.test(digits)) return "#" + digits.replace(/./g, "$&$&")
}

export function rgb(hex: string) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
}

export const toHex = (channels: number[]) =>
  "#" +
  channels
    .map((n) =>
      Math.round(clamp(n, 0, 255))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")

export function fromHex(hex: string, previous?: HSV): HSV {
  const [r, g, b] = rgb(hex)
  const max = Math.max(r, g, b),
    delta = max - Math.min(r, g, b)
  // Black has no measurable saturation, and grays have no hue. Preserve the user's handles.
  if (!delta) return { h: previous?.h ?? 0, s: max ? 0 : (previous?.s ?? 0), v: max / 255 }
  const sector = max === r ? (g - b) / delta : max === g ? 2 + (b - r) / delta : 4 + (r - g) / delta
  return { h: (sector * 60 + 360) % 360, s: delta / max, v: max / 255 }
}

export function hsvHex({ h, s, v }: HSV) {
  return toHex(
    [5, 3, 1].map((offset) => {
      const k = (offset + h / 60) % 6
      return 255 * v * (1 - s * clamp(Math.min(k, 4 - k)))
    }),
  )
}
