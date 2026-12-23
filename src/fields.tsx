"use client"
import { forwardRef, useState, type ComponentPropsWithoutRef as Props, type ReactNode } from "react"
import { Lens } from "./glass.js"
import { IconButton } from "./controls.js"
import { cx, useControllable, clamp, type Style } from "./utils.js"

export function Field({
  label,
  hint,
  error,
  children,
  className,
  ...props
}: Props<"label"> & { label: ReactNode; hint?: ReactNode; error?: ReactNode }) {
  return (
    <label className={cx("lg-field", className)} {...props}>
      <span>{label}</span>
      {children}
      {error ? <small role="alert">{error}</small> : hint && <small>{hint}</small>}
    </label>
  )
}

export type InputProps = Props<"input"> & {
  leading?: ReactNode
  trailing?: ReactNode
  onValueChange?: (text: string) => void
}
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { leading, trailing, className, style, onChange, onValueChange, ...props },
  ref,
) {
  return (
    <span className={cx("lg-surface lg-entry", className)} style={style}>
      <Lens />
      {leading}
      <input
        {...props}
        ref={ref}
        onChange={(e) => {
          onChange?.(e)
          onValueChange?.(e.currentTarget.value)
        }}
      />
      {trailing}
    </span>
  )
})

export const Textarea = forwardRef<HTMLTextAreaElement, Props<"textarea">>(function Textarea(
  { className, style, ...props },
  ref,
) {
  return (
    <span className={cx("lg-surface lg-entry lg-textarea", className)} style={style}>
      <Lens />
      <textarea ref={ref} rows={3} {...props} />
    </span>
  )
})

export function SearchInput({ leading, ...props }: InputProps) {
  return (
    <Input
      leading={
        leading ?? (
          <svg
            width="19"
            height="19"
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="10.5" cy="10.5" r="7.5" />
            <path d="m16 16 5 5" />
          </svg>
        )
      }
      {...props}
      type="search"
    />
  )
}

export function PasswordInput({
  showLabel = "Show password",
  hideLabel = "Hide password",
  ...props
}: InputProps & { showLabel?: string; hideLabel?: string }) {
  const [show, set] = useState(false)
  return (
    <Input
      autoComplete="current-password"
      {...props}
      type={show ? "text" : "password"}
      trailing={
        <IconButton
          size="sm"
          variant="ghost"
          aria-label={show ? hideLabel : showLabel}
          disabled={props.disabled}
          onClick={() => set(!show)}
        >
          <svg
            width="19"
            height="19"
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M2 12Q12 -4 22 12Q12 28 2 12Z" />
            <circle cx="12" cy="12" r="3" />
            {show && <path d="M3 3 21 21" />}
          </svg>
        </IconButton>
      }
    />
  )
}

export type NumberFieldProps = Omit<
  InputProps,
  "min" | "max" | "step" | "onValueChange" | "value" | "defaultValue"
> & {
  min?: number
  max?: number
  step?: number
  value?: number
  defaultValue?: number
  onValueChange?: (n: number) => void
  increaseLabel?: string
  decreaseLabel?: string
}
export function NumberField({
  min,
  max,
  step = 1,
  value,
  defaultValue = min ?? 0,
  onValueChange,
  decreaseLabel = "Decrease",
  increaseLabel = "Increase",
  className,
  ...props
}: NumberFieldProps) {
  const [n, set] = useControllable(value, defaultValue, onValueChange)
  const [draft, edit] = useState<string>()
  function change(next: number) {
    edit(undefined)
    set(clamp(Number(next.toPrecision(12)), min ?? -Infinity, max ?? Infinity))
  }
  const locked = props.disabled || props.readOnly
  return (
    <Input
      {...props}
      className={cx("lg-number", className)}
      type="number"
      value={draft ?? n}
      step={step}
      min={min}
      max={max}
      onValueChange={(v) => {
        edit(v)
        if (v && Number.isFinite(+v)) set(+v)
      }}
      onBlur={(e) => {
        props.onBlur?.(e)
        if (draft !== undefined) change(draft ? +draft : n)
      }}
      leading={
        <IconButton
          variant="ghost"
          aria-label={decreaseLabel}
          disabled={locked || (min !== undefined && n <= min)}
          onClick={() => change(n - step)}
        >
          −
        </IconButton>
      }
      trailing={
        <IconButton
          variant="ghost"
          aria-label={increaseLabel}
          disabled={locked || (max !== undefined && n >= max)}
          onClick={() => change(n + step)}
        >
          +
        </IconButton>
      }
    />
  )
}

export function PinInput({
  length = 4,
  value,
  defaultValue = "",
  onValueChange,
  className,
  style,
  ...props
}: Omit<Props<"input">, "value" | "defaultValue"> & {
  onValueChange?: (v: string) => void
  length?: number
  value?: string
  defaultValue?: string
}) {
  const [text, set] = useControllable(value, defaultValue, onValueChange)
  return (
    <span className={cx("lg-pin", className)} style={{ "--lg-length": length, ...style } as Style}>
      <input
        autoComplete="one-time-code"
        inputMode="numeric"
        pattern={"[0-9]{" + length + "}"}
        {...props}
        value={text}
        onChange={(e) => {
          props.onChange?.(e)
          set(e.target.value.replace(/\D/g, "").slice(0, length))
        }}
      />
      {Array.from({ length }, (_, i) => (
        <span
          className="lg-surface"
          key={i}
          data-current={i === Math.min(length - 1, text.length)}
          aria-hidden
        >
          <Lens />
          {text[i] ?? "·"}
        </span>
      ))}
    </span>
  )
}
