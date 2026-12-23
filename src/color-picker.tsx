"use client"
import { useRef, useState, type PointerEvent } from "react"
import { createPortal } from "react-dom"
import { useAnchoredPanel } from "./anchored-panel.js"
import { fromHex, hsvHex, normalizeHex, rgb, toHex, type HSV } from "./color.js"
import type { InputProps } from "./fields.js"
import { Glass } from "./glass.js"
import { PickerField, type PickerPanelProps } from "./picker-field.js"
import { changeInput, clamp, useLayout, type Style } from "./utils.js"

const defaults = [
  "#ff5263",
  "#ff9b36",
  "#ffdc42",
  "#39da87",
  "#2ecff2",
  "#437aff",
  "#b96cff",
  "#ffffff",
  "#151726",
]
type EyeDropperAPI = new () => { open: () => Promise<{ sRGBHex: string }> }

export type ColorPickerProps = Omit<InputProps, "value" | "defaultValue"> & {
  value?: string
  defaultValue?: string
  swatches?: readonly string[]
}

function ColorPanel({
  anchor,
  field,
  value,
  id,
  lang,
  close,
  swatches,
}: PickerPanelProps & { swatches: readonly string[] }) {
  const panel = useAnchoredPanel(anchor, close, Infinity, 316)
  const original = useRef(value)
  const [model, setModel] = useState(() => fromHex(value))
  const [draft, edit] = useState<{ index: number; text: string }>()
  const zh = /^zh/i.test(lang)
  const channels = rgb(value)
  const hsv = hsvHex(model) === value ? model : fromHex(value, model)
  const EyeDropper = (window as Window & { EyeDropper?: EyeDropperAPI }).EyeDropper
  const [sampleError, setSampleError] = useState(false)

  useLayout(() => {
    panel.current?.querySelector("input")?.focus({ preventScroll: true })
  }, [panel])

  function update(next: HSV) {
    setModel(next)
    changeInput(field, hsvHex(next))
  }
  function pick(hex: string) {
    update(fromHex(hex, hsv))
  }
  function finish(cancel = false) {
    if (cancel) changeInput(field, original.current)
    close()
    anchor.focus({ preventScroll: true })
  }
  async function sample() {
    if (!EyeDropper) return
    setSampleError(false)
    try {
      const { sRGBHex } = await new EyeDropper().open()
      if (panel.current) pick(sRGBHex)
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) setSampleError(true)
    }
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const area = event.currentTarget
    if (event.type === "pointerdown") {
      if (event.button !== 0 || !event.isPrimary) return
      event.preventDefault()
      area.setPointerCapture(event.pointerId)
      area.querySelector("input")?.focus({ preventScroll: true })
    }
    if (!area.hasPointerCapture(event.pointerId)) return
    const rect = area.getBoundingClientRect()
    update({
      ...hsv,
      s: clamp((event.clientX - rect.left) / rect.width),
      v: clamp(1 - (event.clientY - rect.top) / rect.height),
    })
  }

  function changeChannel(index: number, text: string, commit = false) {
    if (index === 0) {
      const hex = normalizeHex(text)
      if (hex && (commit || text.replace("#", "").length === 6)) pick(hex)
    } else if (/^\d+$/.test(text)) {
      const next = [...channels]
      next[index - 1] = Number(text)
      pick(toHex(next))
    }
  }

  const labels = zh ? ["HEX", "红色", "绿色", "蓝色"] : ["HEX", "Red", "Green", "Blue"]
  const colors = swatches.map(normalizeHex).filter((c): c is string => !!c)
  return createPortal(
    <Glass
      className="lg-floating lg-color-panel"
      ref={panel}
      id={id}
      lang={lang}
      role="dialog"
      aria-label={zh ? "选择颜色" : "Choose color"}
      style={{ "--lg-hue": "hsl(" + hsv.h + " 100% 50%)" } as Style}
      onKeyDown={(e) => {
        if (e.key === "Escape" || (e.key === "Enter" && e.target instanceof HTMLInputElement)) {
          e.preventDefault()
          e.stopPropagation()
          if (e.key === "Enter" && draft) changeChannel(draft.index, draft.text, true)
          finish(e.key === "Escape")
        }
        if (e.key === "Tab") {
          const stops = e.currentTarget.querySelectorAll("input,button:enabled")
          if (e.target === stops[e.shiftKey ? 0 : stops.length - 1]) finish()
        }
      }}
    >
      <div data-lg-scroll="">
        <div
          className="lg-color-area"
          onPointerDown={drag}
          onPointerMove={drag}
          onKeyDown={(e) => {
            if (
              e.key !== "ArrowLeft" &&
              e.key !== "ArrowRight" &&
              e.key !== "ArrowUp" &&
              e.key !== "ArrowDown"
            )
              return
            e.preventDefault()
            const axis = e.key === "ArrowLeft" || e.key === "ArrowRight" ? "s" : "v"
            const step =
              (e.shiftKey ? 0.1 : 0.01) * (e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 1)
            update({ ...hsv, [axis]: clamp(hsv[axis] + step) })
          }}
        >
          {(["s", "v"] as const).map((axis, i) => (
            <input
              key={axis}
              type="range"
              aria-label={i ? (zh ? "明度" : "Brightness") : zh ? "饱和度" : "Saturation"}
              aria-orientation={i ? "vertical" : "horizontal"}
              value={Math.round(hsv[axis] * 100)}
              aria-valuetext={Math.round(hsv[axis] * 100) + "%"}
              onChange={(e) => update({ ...hsv, [axis]: e.currentTarget.valueAsNumber / 100 })}
            />
          ))}
          <span
            aria-hidden
            style={{
              left: hsv.s * 100 + "%",
              top: (1 - hsv.v) * 100 + "%",
              backgroundColor: value,
            }}
          />
        </div>
        <div className="lg-color-tools">
          {EyeDropper && (
            <button
              type="button"
              onClick={sample}
              aria-label={zh ? "屏幕取色" : "Pick screen color"}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                aria-hidden
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.9"
              >
                <path d="m14 7 4-4a2.2 2.2 0 0 1 3 3l-4 4M11 6l7 7M12 8 3.7 16.3 3 21l4.7-.7L16 12" />
              </svg>
            </button>
          )}
          <input
            type="range"
            min={0}
            max={360}
            aria-label={zh ? "色相" : "Hue"}
            aria-valuetext={Math.round(hsv.h) + "°"}
            value={Math.round(hsv.h)}
            onChange={(e) => update({ ...hsv, h: e.currentTarget.valueAsNumber })}
          />
          <button type="button" onClick={() => finish()} aria-label={zh ? "完成" : "Done"}>
            <svg
              width="19"
              height="19"
              viewBox="0 0 20 20"
              aria-hidden
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.2"
            >
              <path d="m4 10 4 4 8-9" />
            </svg>
          </button>
        </div>
        {sampleError && (
          <span role="status">
            {zh ? "取色失败，请重试。" : "Could not sample this color. Try again."}
          </span>
        )}
        <div className="lg-color-fields">
          {["HEX", "R", "G", "B"].map((key, index) => (
            <label key={key}>
              {key}
              <input
                aria-label={labels[index]}
                type={index ? "number" : "text"}
                inputMode={index ? "numeric" : "text"}
                min={index ? 0 : undefined}
                max={index ? 255 : undefined}
                autoComplete="off"
                spellCheck={false}
                value={
                  draft?.index === index
                    ? draft.text
                    : index
                      ? channels[index - 1]
                      : value.toUpperCase()
                }
                onFocus={(e) => e.currentTarget.select()}
                onChange={(e) => {
                  const text = e.currentTarget.value
                  edit({ index, text })
                  changeChannel(index, text)
                }}
                onBlur={(e) => {
                  // Returning focus to the trigger must not recommit a cancelled edit.
                  if (draft?.index === index && e.relatedTarget !== anchor)
                    changeChannel(index, e.currentTarget.value, true)
                  edit(undefined)
                }}
              />
            </label>
          ))}
        </div>
        {!!colors.length && (
          <div className="lg-color-presets" role="group" aria-label={zh ? "预设颜色" : "Presets"}>
            {colors.map((color, i) => (
              <button
                key={i}
                type="button"
                aria-label={color.toUpperCase()}
                aria-pressed={color === value}
                style={{ backgroundColor: color }}
                onClick={() => pick(color)}
              />
            ))}
          </div>
        )}
      </div>
    </Glass>,
    anchor.closest("dialog") ?? document.body,
  )
}

export function ColorPicker({
  value,
  defaultValue = "#139fff",
  swatches = defaults,
  ...props
}: ColorPickerProps) {
  return (
    <PickerField
      {...props}
      kind="color"
      value={value === undefined ? undefined : (normalizeHex(value) ?? "#000000")}
      defaultValue={value === undefined ? (normalizeHex(defaultValue) ?? "#000000") : undefined}
      renderValue={(color) => (
        <>
          <span className="lg-color-swatch" aria-hidden style={{ backgroundColor: color }} />
          {color.toUpperCase()}
        </>
      )}
      renderPanel={(panel) => <ColorPanel {...panel} swatches={swatches} />}
    />
  )
}
