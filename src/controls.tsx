"use client"
import {
  forwardRef,
  useId,
  useRef,
  type ComponentPropsWithoutRef as Props,
  type ReactNode,
} from "react"
import { Lens, useFinish, type Material } from "./glass.js"
import { cx, useControllable, moveFocus, clamp, type Choice, type Style } from "./utils.js"

export interface ButtonProps extends Props<"button"> {
  finish?: Material["finish"]
  variant?: "glass" | "primary" | "danger" | "ghost"
  size?: "sm" | "md" | "lg"
  loading?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    children,
    variant = "glass",
    finish,
    type = "button",
    size = "md",
    loading,
    disabled,
    ...props
  },
  ref,
) {
  const frosted = useFinish(finish) === "frosted" && variant === "glass"
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        "lg-surface lg-button lg-press",
        "lg-" + variant + "-button",
        "lg-" + size,
        className,
      )}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      {...props}
    >
      {variant !== "ghost" && <Lens finish={finish} />}
      {loading && <span className="lg-spinner" aria-hidden />}
      {frosted && typeof children === "string" ? (
        <span className="lg-frost-label">{children}</span>
      ) : (
        children
      )}
    </button>
  )
})

export const IconButton = forwardRef<HTMLButtonElement, ButtonProps & { "aria-label": string }>(
  function IconButton({ className, ...props }, ref) {
    return <Button ref={ref} className={cx("lg-icon", className)} {...props} />
  },
)

export function ButtonGroup({ className, children, ...props }: Props<"div">) {
  return (
    <div className={cx("lg-surface lg-group", className)} role="group" {...props}>
      <Lens />
      {children}
    </div>
  )
}

type Press = {
  pressed?: boolean
  defaultPressed?: boolean
  onPressedChange?: (pressed: boolean) => void
}
export function Toggle({
  pressed,
  defaultPressed = false,
  onPressedChange,
  onClick,
  ...props
}: ButtonProps & Press) {
  const [active, set] = useControllable(pressed, defaultPressed, onPressedChange)
  return (
    <Button
      aria-pressed={active}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) set(!active)
      }}
      {...props}
    />
  )
}

export type ToggleGroupProps = Omit<Props<"div">, "defaultValue" | "onChange"> & {
  items: Choice[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (items: string[]) => void
}
export function ToggleGroup({
  items,
  value,
  defaultValue = [],
  onValueChange,
  ...props
}: ToggleGroupProps) {
  const [selected, set] = useControllable(value, defaultValue, onValueChange)
  return (
    <ButtonGroup {...props}>
      {items.map((item) => (
        <Toggle
          key={item.value}
          variant="ghost"
          disabled={item.disabled}
          pressed={selected.includes(item.value)}
          onPressedChange={(on) =>
            set(on ? [...selected, item.value] : selected.filter((x) => x !== item.value))
          }
        >
          {item.label}
        </Toggle>
      ))}
    </ButtonGroup>
  )
}

export type CheckProps = Omit<Props<"input">, "type" | "size"> & {
  onCheckedChange?: (checked: boolean) => void
  size?: "sm" | "md" | "lg"
}
// Let the native click commit the change. A short drag that comes back to
// its starting side should leave the form, including its change event, alone.
function useSwitchDrag() {
  const drag = useRef<{ start: number; dir: number; last?: number; id: number } | null>(null)
  const cancelClick = useRef(false)
  return {
    onPointerDown(e: React.PointerEvent<HTMLSpanElement>) {
      const input = e.target as HTMLInputElement
      if (!e.isPrimary || e.button !== 0 || input.disabled || e.defaultPrevented) return
      input.setPointerCapture(e.pointerId)
      cancelClick.current = false
      drag.current = {
        start: e.clientX,
        dir: getComputedStyle(input).direction === "rtl" ? -1 : 1,
        id: e.pointerId,
      }
    },
    onPointerMove(e: React.PointerEvent<HTMLSpanElement>) {
      const state = drag.current
      if (!state || state.id !== e.pointerId) return
      const delta = e.clientX - state.start
      if (state.last === undefined && Math.abs(delta) < 4) return
      const input = e.target as HTMLInputElement
      const next = clamp(Number(input.checked) + (state.dir * delta) / (input.offsetWidth * 0.38))
      state.last = next
      e.currentTarget.style.setProperty("--lg-drag", 5 + 38 * next + "%")
      e.currentTarget.dataset.dragging = ""
    },
    onPointerUp(e: React.PointerEvent<HTMLSpanElement>) {
      const state = drag.current
      if (!state || state.id !== e.pointerId) return
      cancelClick.current =
        state.last !== undefined && state.last >= 0.5 === (e.target as HTMLInputElement).checked
      drag.current = null
      e.currentTarget.style.removeProperty("--lg-drag")
      delete e.currentTarget.dataset.dragging
    },
    onPointerCancel(e: React.PointerEvent<HTMLSpanElement>) {
      drag.current = null
      e.currentTarget.style.removeProperty("--lg-drag")
      delete e.currentTarget.dataset.dragging
    },
    onClickCapture(e: React.MouseEvent<HTMLSpanElement>) {
      if (cancelClick.current && e.detail) {
        e.preventDefault()
        e.stopPropagation()
      }
      cancelClick.current = false
    },
  }
}

function checkControl(kind: "switch" | "checkbox") {
  return forwardRef<HTMLInputElement, CheckProps>(function Check(
    { className, style, onCheckedChange, onChange, size = "md", ...props },
    ref,
  ) {
    const gestures = useSwitchDrag()
    return (
      <span
        {...(kind === "switch" ? gestures : {})}
        className={cx("lg-check", "lg-" + kind, "lg-" + size, className)}
        style={style}
      >
        <input
          ref={ref}
          type="checkbox"
          role={kind === "switch" ? "switch" : undefined}
          onChange={(e) => {
            onChange?.(e)
            onCheckedChange?.(e.currentTarget.checked)
          }}
          {...props}
        />
        <span className="lg-surface lg-track">
          <Lens />
          {kind === "switch" ? (
            <span className="lg-surface lg-knob">
              <Lens />
            </span>
          ) : (
            <svg aria-hidden viewBox="0 0 24 24">
              <path
                d="m5 12 5 5 9-10"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
      </span>
    )
  })
}
export const Switch = checkControl("switch")
export const Checkbox = checkControl("checkbox")

export type GroupProps = Omit<Props<"div">, "defaultValue" | "onChange"> & {
  items: Choice[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}
export function RadioGroup({
  items,
  value,
  defaultValue,
  name,
  required,
  onValueChange,
  className,
  ...props
}: GroupProps & { name?: string; required?: boolean }) {
  const id = useId()
  return (
    <div role="radiogroup" className={cx("lg-radios", className)} {...props}>
      {items.map((item) => (
        <label key={item.value}>
          <input
            type="radio"
            name={name ?? id}
            value={item.value}
            checked={value === undefined ? undefined : value === item.value}
            defaultChecked={value === undefined ? defaultValue === item.value : undefined}
            onChange={() => onValueChange?.(item.value)}
            disabled={item.disabled}
            required={required}
          />
          {item.label}
        </label>
      ))}
    </div>
  )
}

export type SliderProps = Omit<
  Props<"input">,
  "type" | "value" | "defaultValue" | "min" | "max" | "size"
> & {
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  onValueChange?: (n: number) => void
}
export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  {
    className,
    style,
    min = 0,
    max = 100,
    value,
    defaultValue = (min + max) / 2,
    onValueChange,
    onChange,
    ...props
  },
  ref,
) {
  const [current, set] = useControllable(value, defaultValue, onValueChange)
  const amount = clamp((current - min) / (max - min || 1))
  return (
    <span
      className={cx("lg-slider", className)}
      style={{ "--lg-value": amount * 100 + "%", ...style } as Style}
    >
      <input
        type="range"
        min={min}
        max={max}
        ref={ref}
        value={current}
        onChange={(e) => {
          set(e.currentTarget.valueAsNumber)
          onChange?.(e)
        }}
        {...props}
      />
      <span className="lg-rail">
        <span />
      </span>
      <span className="lg-path">
        <span className="lg-surface lg-knob">
          <Lens />
        </span>
      </span>
    </span>
  )
})

export function Rating({
  max = 5,
  value,
  defaultValue = 0,
  onValueChange,
  name,
  icon = "★",
  ...props
}: Omit<Props<"div">, "defaultValue"> & {
  max?: number
  value?: number
  defaultValue?: number
  name?: string
  icon?: ReactNode
  onValueChange?: (rating: number) => void
}) {
  const [rating, set] = useControllable(value, defaultValue, onValueChange)
  const id = useId()
  return (
    <div role="radiogroup" {...props} className={cx("lg-rating lg-surface", props.className)}>
      <Lens />
      {Array.from({ length: max }, (_, i) => (
        <label key={i} data-filled={rating > i}>
          <input
            name={name ?? id}
            type="radio"
            value={i + 1}
            aria-label={i + 1 + " / " + max}
            checked={i + 1 === rating}
            onChange={() => set(i + 1)}
          />
          {icon}
        </label>
      ))}
    </div>
  )
}

export type SelectorProps = GroupProps & { kind?: "segments" | "tabs" | "dock"; panelId?: string }
export function SegmentedControl({
  items,
  value,
  defaultValue,
  onValueChange,
  className,
  kind = "segments",
  panelId,
  onKeyDown,
  ...props
}: SelectorProps) {
  const first = items.find((i) => !i.disabled)?.value ?? ""
  const [current, set] = useControllable(value, defaultValue ?? first, onValueChange)
  const selected = items.findIndex((i) => i.value === current && !i.disabled)
  const tabs = kind === "tabs"
  return (
    <div
      className={cx("lg-surface lg-selector", "lg-" + kind, className)}
      role={tabs ? "tablist" : "radiogroup"}
      {...props}
      onKeyDown={(e) => {
        onKeyDown?.(e)
        if (!e.defaultPrevented) moveFocus(e, "button:enabled")?.click()
      }}
      style={{ "--lg-cols": items.length, "--lg-index": selected, ...props.style } as Style}
    >
      <Lens />
      {selected >= 0 && (
        <span className="lg-surface lg-indicator">
          <Lens />
        </span>
      )}
      {items.map((item, i) => (
        <button
          type="button"
          role={tabs ? "tab" : "radio"}
          key={item.value}
          disabled={item.disabled}
          tabIndex={i === selected || (selected < 0 && item.value === first) ? 0 : -1}
          aria-selected={tabs ? selected === i : undefined}
          aria-checked={tabs ? undefined : selected === i}
          id={tabs ? panelId + "-tab-" + i : undefined}
          aria-controls={tabs ? panelId + "-" + i : undefined}
          onClick={() => set(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

export function Dock(props: GroupProps) {
  return <SegmentedControl {...props} kind="dock" />
}
export function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  ...props
}: Omit<GroupProps, "items"> & { items: (Choice & { content: ReactNode })[] }) {
  const [current, set] = useControllable(
    value,
    defaultValue ?? items.find((i) => !i.disabled)?.value ?? "",
    onValueChange,
  )
  const id = useId()
  return (
    <div className="lg-tabset">
      <SegmentedControl
        items={items}
        value={current}
        onValueChange={set}
        kind="tabs"
        panelId={id}
        {...props}
      />
      {items.map((item, i) => (
        <div
          key={item.value}
          role="tabpanel"
          tabIndex={0}
          id={id + "-" + i}
          aria-labelledby={id + "-tab-" + i}
          hidden={item.value !== current}
        >
          {item.content}
        </div>
      ))}
    </div>
  )
}

export type RangeSliderProps = Omit<Props<"div">, "onChange" | "defaultValue"> & {
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  labels?: [string, string]
  names?: [string, string]
  value?: [number, number]
  defaultValue?: [number, number]
  onValueChange?: (next: [number, number]) => void
}
export function RangeSlider({
  value,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  labels = ["Minimum", "Maximum"],
  names,
  onValueChange,
  className,
  style,
  ...props
}: RangeSliderProps) {
  const [values, set] = useControllable<[number, number]>(
    value,
    defaultValue ?? [min, max],
    onValueChange,
  )
  const low = clamp(values[0], min, max),
    high = clamp(values[1], low, max)
  const percent = (n: number) => ((n - min) / (max - min || 1)) * 100 + "%"
  return (
    <div
      role="group"
      className={cx("lg-slider lg-range", className)}
      style={{ "--lg-start": percent(low), "--lg-end": percent(high), ...style } as Style}
      {...props}
    >
      <span className="lg-rail">
        <span />
      </span>
      {[low, high].map((n, i) => (
        <span className="lg-handle" key={i} style={{ "--lg-value": percent(n) } as Style}>
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={n}
            disabled={disabled}
            aria-label={labels[i]}
            name={names?.[i]}
            aria-valuemin={i ? low : min}
            aria-valuemax={i ? max : high}
            onChange={(e) => {
              const v = e.currentTarget.valueAsNumber
              set(i ? [low, Math.max(low, v)] : [Math.min(high, v), high])
            }}
          />
          <span className="lg-path">
            <span className="lg-surface lg-knob">
              <Lens />
            </span>
          </span>
        </span>
      ))}
    </div>
  )
}
