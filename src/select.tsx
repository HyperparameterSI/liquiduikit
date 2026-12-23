"use client"
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef as Props,
  type KeyboardEvent,
} from "react"
import { Chevron, OptionList, type Item } from "./option-list.js"
import { Lens } from "./glass.js"
import { cx, useLayout } from "./utils.js"

function itemsOf(select: HTMLSelectElement): Item[] {
  return Array.from(select.options)
    .filter((option) => !option.hidden && !option.closest("optgroup[hidden]"))
    .map((option) => ({
      index: option.index,
      label: option.label,
      disabled: option.matches(":disabled"),
      group: option.closest("optgroup")?.label ?? "",
    }))
}

export type SelectProps = Props<"select"> & { onValueChange?: (value: string) => void }

export function Select({
  children,
  className,
  style,
  onChange,
  onValueChange,
  ...props
}: SelectProps) {
  const id = useId()
  const native = useRef<HTMLSelectElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [label, setLabel] = useState<string>()
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const [active, setActive] = useState(-1)
  const search = useRef({ text: "", time: 0 })
  const single = !props.multiple && (props.size ?? 1) <= 1
  const enhanced = single && label !== undefined
  const select = native.current
  const items = open && select ? itemsOf(select) : []

  // The real select handles SSR, validation, form data, controlled updates and reset.
  const sync = () => setLabel(native.current?.selectedOptions[0]?.label ?? "")
  useLayout(() => {
    if (!single) return
    const field = native.current!
    sync()
    const form = field.form
    function reset() {
      setOpen(false)
      queueMicrotask(sync)
    }
    form?.addEventListener("reset", reset)
    return () => form?.removeEventListener("reset", reset)
  }, [single, props.form])
  useLayout(() => {
    if (single) sync()
  }, [children, props.value, single])
  useEffect(() => {
    if (props.disabled || !single) setOpen(false)
  }, [props.disabled, single])

  function show() {
    const field = native.current!
    const enabled = itemsOf(field).filter((o) => !o.disabled)
    const next = enabled.find((o) => o.index === field.selectedIndex) ?? enabled[0]
    if (!next) return
    setActive(next.index)
    setOpen(true)
  }

  function choose(index: number) {
    const field = native.current!
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
    if (
      field.selectedIndex === index ||
      !field.options[index] ||
      field.options[index].matches(":disabled")
    )
      return
    field.selectedIndex = index
    field.dispatchEvent(new Event("input", { bubbles: true }))
    field.dispatchEvent(new Event("change", { bubbles: true }))
    sync()
  }

  function keyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.nativeEvent.isComposing || e.ctrlKey || e.metaKey) return
    if (e.key === "Escape" && open) {
      e.preventDefault()
      e.stopPropagation()
      setOpen(false)
      return
    }
    if (e.key === "Tab") {
      setOpen(false)
      return
    }
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault()
      if (open) choose(active)
      else show()
      return
    }
    const field = native.current!
    const options = (open ? items : itemsOf(field)).filter((o) => !o.disabled)
    if (!options.length) return
    const current = options.findIndex((o) => o.index === (open ? active : field.selectedIndex))
    let next: Item | undefined
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      if (!open) {
        show()
        return
      }
      next = options[(current + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length]
    } else if (e.key === "Home") next = options[0]
    else if (e.key === "End") next = options.at(-1)
    else if (e.key.length === 1 && !e.altKey) {
      const previous = e.timeStamp - search.current.time < 600 ? search.current.text : ""
      const key = e.key.toLocaleLowerCase()
      const text = previous === key ? key : previous + key
      search.current = { text, time: e.timeStamp }
      const start = current + (text.length === 1 ? 1 : 0)
      next = [...options.slice(start), ...options.slice(0, start)].find((o) =>
        o.label.toLocaleLowerCase().startsWith(text),
      )
    }
    if (next) {
      e.preventDefault()
      if (open) setActive(next.index)
      else choose(next.index)
    }
  }

  return (
    <span className={cx("lg-surface lg-entry lg-select", className)} style={style}>
      <Lens />
      {enhanced && (
        <button
          type="button"
          role="combobox"
          ref={trigger}
          id={props.id ?? id + "-trigger"}
          disabled={props.disabled}
          tabIndex={props.tabIndex}
          title={props.title}
          aria-label={props["aria-label"]}
          aria-labelledby={props["aria-labelledby"]}
          aria-describedby={props["aria-describedby"]}
          aria-required={props.required}
          aria-invalid={props["aria-invalid"]}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          aria-activedescendant={open ? id + "-" + active : undefined}
          onClick={() => (open ? setOpen(false) : show())}
          onKeyDown={keyDown}
        >
          <span>{label}</span>
        </button>
      )}
      <select
        ref={native}
        {...props}
        id={enhanced ? undefined : props.id}
        aria-hidden={enhanced || props["aria-hidden"]}
        aria-label={enhanced ? undefined : props["aria-label"]}
        aria-labelledby={enhanced ? undefined : props["aria-labelledby"]}
        tabIndex={enhanced ? -1 : props.tabIndex}
        onFocus={(e) => {
          if (enhanced) trigger.current?.focus()
          props.onFocus?.(e)
        }}
        onChange={(e) => {
          onChange?.(e)
          onValueChange?.(e.currentTarget.value)
          queueMicrotask(sync)
        }}
      >
        {children}
      </select>
      {single && <Chevron />}
      {open && enhanced && trigger.current && select && (
        <OptionList
          anchor={trigger.current}
          id={id}
          items={items}
          active={active}
          selected={select.selectedIndex}
          choose={choose}
          activate={setActive}
          close={close}
        />
      )}
    </span>
  )
}
