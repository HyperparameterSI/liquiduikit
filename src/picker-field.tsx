"use client"
import { useCallback, useId, useRef, useState, type ReactNode } from "react"
import type { InputProps } from "./fields.js"
import { Lens } from "./glass.js"
import { changeInput, cx, useLayout } from "./utils.js"

export type PickerPanelProps = {
  anchor: HTMLButtonElement
  field: HTMLInputElement
  value: string
  id: string
  lang: string
  close: () => void
}

export function PickerField({
  kind,
  renderValue,
  renderPanel,
  className,
  style,
  leading,
  trailing,
  onChange,
  onValueChange,
  ...props
}: InputProps & {
  kind: "date" | "color"
  renderValue: (value: string, lang: string) => ReactNode
  renderPanel: (props: PickerPanelProps) => ReactNode
}) {
  const native = useRef<HTMLInputElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [lang, setLang] = useState("")
  const [value, setValue] = useState("")
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const id = useId()
  const locked = props.disabled || props.readOnly

  // Keep the form field for server rendering, native validation and form submission.
  useLayout(() => {
    const field = native.current!
    const form = field.form
    function reset() {
      close()
      queueMicrotask(() => setValue(field.value))
    }
    form?.addEventListener("reset", reset)
    return () => form?.removeEventListener("reset", reset)
  }, [props.form, close])
  useLayout(() => {
    const field = native.current!
    setLang(field.closest<HTMLElement>("[lang]")?.lang || navigator.language)
    setValue(field.value)
    if (locked) close()
  })

  return (
    <span className={cx("lg-surface lg-entry lg-picker", "lg-" + kind, className)} style={style}>
      <Lens />
      {lang && (
        <button
          type="button"
          id={props.id ?? id + "-trigger"}
          ref={trigger}
          disabled={props.disabled}
          tabIndex={props.tabIndex}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          aria-label={props["aria-label"]}
          aria-labelledby={props["aria-labelledby"]}
          aria-describedby={[id + "-value", props["aria-describedby"]].filter(Boolean).join(" ")}
          aria-invalid={props["aria-invalid"]}
          aria-disabled={props.readOnly}
          title={props.title}
          onClick={() => !locked && setOpen(!open)}
          onKeyDown={(e) => {
            if (!locked && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
              e.preventDefault()
              setOpen(true)
            }
            if (kind === "date" && !locked && (e.key === "Delete" || e.key === "Backspace")) {
              e.preventDefault()
              changeInput(native.current!, "")
            }
          }}
        >
          {leading}
          <span id={id + "-value"}>{renderValue(value, lang)}</span>
          {trailing}
        </button>
      )}
      <input
        {...props}
        ref={native}
        type={kind}
        id={lang ? undefined : props.id}
        aria-hidden={!!lang || undefined}
        aria-label={lang ? undefined : props["aria-label"]}
        aria-labelledby={lang ? undefined : props["aria-labelledby"]}
        tabIndex={lang ? -1 : props.tabIndex}
        onFocus={(e) => {
          if (lang) trigger.current?.focus()
          props.onFocus?.(e)
        }}
        onChange={(e) => {
          setValue(e.currentTarget.value)
          onChange?.(e)
          onValueChange?.(e.currentTarget.value)
        }}
      />
      {open &&
        !locked &&
        native.current &&
        trigger.current &&
        renderPanel({
          anchor: trigger.current,
          field: native.current,
          value,
          id,
          lang,
          close,
        })}
    </span>
  )
}
