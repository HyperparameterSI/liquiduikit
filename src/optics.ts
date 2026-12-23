import { clamp } from "./utils.js"

const textures = new Map<string, string>()

// Encode the inward normal of the rounded rim in R and G. A flat centre
// leaves the backdrop at 1:1. Only the edge has a steep optical gradient.
export function lensMap(width: number, height: number, radius: number) {
  const ratio = Math.min(1, 512 / width, 256 / height)
  const w = Math.max(1, Math.round(width * ratio)),
    h = Math.max(1, Math.round(height * ratio))
  const r = Math.min(w / 2, h / 2, Math.round(radius * ratio))
  const key = [w, h, r].join("/")
  const cached = textures.get(key)
  if (cached) return cached
  const canvas = document.createElement("canvas")
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const map = ctx.createImageData(w, h)
  const depth = Math.min(w / 3, h / 3, 16 * ratio)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = x + 0.5 - w / 2,
        dy = y + 0.5 - h / 2
      const a = Math.abs(dx) - w / 2 + r,
        b = Math.abs(dy) - h / 2 + r
      const u = Math.max(a, 0),
        v = Math.max(b, 0)
      const length = Math.sqrt(u * u + v * v)
      const distance = r - length - Math.min(0, Math.max(a, b))
      const t = clamp(1 - distance / depth)
      const bend = 127 * t * t * (0.45 + 0.55 * t)
      const i = 4 * (y * w + x)
      map.data[i] = 127.5 - Math.sign(dx) * bend * (length ? u / length : Number(a > b))
      map.data[i + 1] = 127.5 - Math.sign(dy) * bend * (length ? v / length : Number(b >= a))
      map.data[i + 3] = 255
    }
  }
  ctx.putImageData(map, 0, 0)
  const url = canvas.toDataURL()
  if (textures.size >= 48) textures.delete(textures.keys().next().value!)
  textures.set(key, url)
  return url
}
