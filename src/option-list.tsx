"use client"
import { useAnchoredPanel } from "./anchored-panel.js"
import { createPortal } from "react-dom"
import { Glass } from "./glass.js"
import { useLayout } from "./utils.js"

export type Item = { index: number; label: string; disabled?: boolean; group?: string }

export function Chevron() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16">
      <path
        d="m3 6 5 5 5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// Keep the scrollable rows separate from the fixed lens, including in a modal.
export function OptionList({
  anchor,
  id,
  items,
  active,
  selected,
  activate,
  choose,
  close,
}: {
  anchor: HTMLElement
  id: string
  items: Item[]
  active: number
  selected: number
  activate: (index: number) => void
  choose: (index: number) => void
  close: () => void
}) {
  const panel = useAnchoredPanel(anchor, close, 300)
  useLayout(() => {
    const list = panel.current!.querySelector<HTMLElement>(".lg-options")!
    const row = list.querySelector<HTMLElement>("[data-active=true]")
    if (!row) {
      list.style.removeProperty("--lg-option-height")
      list.scrollTop = 0
      return
    }
    const body = row.querySelector<HTMLElement>(".lg-option-body")!
    list.style.setProperty("--lg-option-y", row.offsetTop + body.offsetTop + "px")
    list.style.setProperty("--lg-option-height", body.offsetHeight + "px")
    if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop
    else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight
  }, [active, items.length])

  return createPortal(
    <Glass
      className="lg-floating lg-select-panel"
      ref={panel}
      onMouseDown={(event) => event.preventDefault()}
    >
      <div
        role="listbox"
        data-lg-scroll=""
        className="lg-options"
        id={id}
        aria-labelledby={anchor.id}
      >
        {items.map(({ index, label, disabled, group }, i) => (
          <div
            role="option"
            key={index}
            id={id + "-" + index}
            aria-selected={index === selected}
            aria-disabled={disabled || undefined}
            data-active={index === active}
            data-group={group && items[i - 1]?.group !== group ? group : undefined}
            onPointerMove={(e) => {
              if (!disabled && e.pointerType !== "touch") activate(index)
            }}
            onClick={(e) => {
              e.preventDefault()
              if (!disabled) choose(index)
            }}
          >
            <span className="lg-option-body">
              <span>{label}</span>
              {index === selected && (
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden>
                  <path
                    d="m4 10 4 4 8-9"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
          </div>
        ))}
      </div>
    </Glass>,
    anchor.closest("dialog") ?? document.body,
  )
}
