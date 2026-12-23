"use client"
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react"
import { Input, type InputProps } from "./fields.js"
import { Chevron, OptionList } from "./option-list.js"
import { cx, changeInput } from "./utils.js"

export type ComboboxProps = InputProps & { options: readonly string[]; toggleLabel?: string }

export function Combobox({
  options,
  toggleLabel = "Toggle suggestions",
  className,
  trailing,
  ...props
}: ComboboxProps) {
  const id = useId()
  const field = useRef<HTMLInputElement>(null)
  const [search, setSearch] = useState<{ text: string; all: boolean }>()
  const [active, setActive] = useState(-1)
  const close = useCallback(() => setSearch(undefined), [])
  const locked = props.disabled || props.readOnly
  const value = String(props.value ?? search?.text ?? "")
  const query = search?.all ? "" : value.trim().toLocaleLowerCase()
  const matches =
    search && !locked ? options.filter((label) => label.toLocaleLowerCase().includes(query)) : []
  const open = matches.length > 0
  const highlighted = active < matches.length ? active : -1

  useEffect(() => {
    const form = field.current?.form
    form?.addEventListener("reset", close)
    return () => form?.removeEventListener("reset", close)
  }, [close, props.form])

  function show(text: string, all = false) {
    if (locked) return
    const selected = options.indexOf(text)
    setSearch({ text, all: all || selected !== -1 })
    setActive(selected)
  }

  function choose(index: number) {
    const input = field.current!
    const label = matches[index]
    if (label === undefined || locked) return
    input.focus({ preventScroll: true })
    changeInput(input, label)
    close()
  }

  function keyDown(event: KeyboardEvent<HTMLInputElement>) {
    props.onKeyDown?.(event)
    if (
      locked ||
      event.defaultPrevented ||
      event.nativeEvent.isComposing ||
      event.ctrlKey ||
      event.metaKey
    )
      return
    if (event.key === "Tab") close()
    if (event.key === "Escape" && open) {
      event.preventDefault()
      event.stopPropagation()
      close()
    }
    if (event.key === "Enter" && open && highlighted >= 0) {
      event.preventDefault()
      choose(highlighted)
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
    event.preventDefault()
    const down = event.key === "ArrowDown"
    if (!open) {
      show(event.currentTarget.value, true)
      if (!options.includes(event.currentTarget.value)) setActive(down ? 0 : options.length - 1)
    } else {
      const start = highlighted < 0 && !down ? 0 : highlighted
      setActive((start + (down ? 1 : -1) + matches.length) % matches.length)
    }
  }

  return (
    <>
      <Input
        autoComplete="off"
        {...props}
        ref={field}
        list={undefined}
        className={cx("lg-combobox", className)}
        id={props.id ?? id + "-field"}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-activedescendant={open && highlighted >= 0 ? id + "-" + highlighted : undefined}
        onFocus={(event) => {
          props.onFocus?.(event)
          if (!event.defaultPrevented) show(event.currentTarget.value)
        }}
        onClick={(event) => {
          props.onClick?.(event)
          if (!open && !event.defaultPrevented) show(event.currentTarget.value)
        }}
        onBlur={(event) => {
          props.onBlur?.(event)
          close()
        }}
        onChange={(event) => {
          setSearch({ text: event.currentTarget.value, all: false })
          setActive(-1)
          props.onChange?.(event)
        }}
        onKeyDown={keyDown}
        trailing={
          trailing ?? (
            <button
              type="button"
              className="lg-combo-trigger"
              aria-label={toggleLabel}
              aria-expanded={open}
              aria-controls={open ? id : undefined}
              tabIndex={-1}
              disabled={locked}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                const input = field.current!
                input.focus({ preventScroll: true })
                if (open) close()
                else show(input.value, true)
              }}
            >
              <Chevron />
            </button>
          )
        }
      />
      {open && field.current && (
        <OptionList
          anchor={field.current}
          id={id}
          items={matches.map((label, index) => ({ label, index }))}
          active={highlighted}
          selected={matches.indexOf(value)}
          activate={setActive}
          choose={choose}
          close={close}
        />
      )}
    </>
  )
}
