import assert from "node:assert/strict"
import test from "node:test"
import { fromHex, hsvHex, normalizeHex, toHex } from "../dist/color.js"

test("RGB, HSV and short HEX values round-trip without drifting", () => {
  assert.equal(normalizeHex("#aB1"), "#aabb11")
  assert.equal(normalizeHex("F0AFF0"), "#f0aff0")
  assert.equal(normalizeHex("not a color"), undefined)
  for (let r = 0; r <= 255; r += 17) {
    for (let g = 0; g <= 255; g += 17) {
      for (let b = 0; b <= 255; b += 17) {
        const hex = toHex([r, g, b])
        assert.equal(hsvHex(fromHex(hex)), hex)
      }
    }
  }
})

test("hue is preserved through gray and the handles can return from black", () => {
  const blue = fromHex("#0000ff")
  assert.deepEqual(blue, { h: 240, s: 1, v: 1 })
  assert.equal(fromHex("#808080", blue).h, 240)
  const black = fromHex("#000000", blue)
  assert.equal(hsvHex({ ...black, v: 1 }), "#0000ff")
  assert.equal(hsvHex({ h: 360, s: 1, v: 1 }), "#ff0000")
})
