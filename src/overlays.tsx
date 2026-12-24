"use client"
import { useId, useRef, useState, useEffect, type ReactNode, type HTMLAttributes } from "react"
import { createPortal } from "react-dom"
import { Button, IconButton, type ButtonProps } from "./controls.js"
import { Glass, useFinish, Lens } from "./glass.js"
import { SearchInput } from "./fields.js"
import { cx, useControllable, moveFocus } from "./utils.js"

export interface OverlayProps {
  trigger?: ReactNode
  triggerProps?: ButtonProps
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
  children?: ReactNode | ((close: () => void) => ReactNode)
}

export type DialogProps = OverlayProps & {
  title: ReactNode
  description?: ReactNode
  closeLabel?: string
  side?: "center" | "left" | "right" | "bottom"
}
export function Dialog({
  trigger,
  triggerProps,
  title,
  description,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  className,
  closeLabel = "Close",
  side = "center",
}: DialogProps) {
  const frosted = useFinish() === "frosted"
  const [shown, set] = useControllable(open, defaultOpen, onOpenChange)
  const id = useId(),
    ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    if (!shown) return
    dialog.showModal()
    return () => dialog.close()
  }, [shown])
  return (
    <>
      {trigger != null && (
        <Button
          aria-haspopup="dialog"
          aria-controls={id}
          {...triggerProps}
          onClick={(e) => {
            triggerProps?.onClick?.(e)
            if (!e.defaultPrevented) set(true)
          }}
        >
          {trigger}
        </Button>
      )}
      <dialog
        id={id}
        ref={ref}
        className={cx("lg-modal", "lg-" + side, className)}
        aria-labelledby={id + "-title"}
        aria-describedby={description ? id + "-desc" : undefined}
        onCancel={(e) => {
          e.preventDefault()
          set(false)
        }}
        onClose={(e) => {
          if (shown && !e.currentTarget.open) set(false)
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) set(false)
        }}
      >
        {shown && (
          <div className={cx("lg-modal-body lg-surface", frosted && "lg-frosted")}>
            <Lens />
            <div className="lg-modal-head">
              <h2 id={id + "-title"}>{title}</h2>
              <IconButton size="sm" aria-label={closeLabel} onClick={() => set(false)}>
                ×
              </IconButton>
            </div>
            {description && <p id={id + "-desc"}>{description}</p>}
            {typeof children === "function" ? children(() => set(false)) : children}
          </div>
        )}
      </dialog>
    </>
  )
}
export function Sheet(props: DialogProps) {
  return <Dialog side="right" {...props} />
}
export function Drawer(props: Omit<DialogProps, "side">) {
  return <Dialog {...props} side="bottom" />
}

type PopoverProps = OverlayProps & {
  "aria-label"?: string
  role?: "menu" | "dialog"
  align?: "start" | "end" | "center"
}
export function Popover({
  trigger,
  triggerProps,
  children,
  align = "center",
  role = "dialog",
  "aria-label": label,
  open,
  defaultOpen = false,
  onOpenChange,
  className,
}: PopoverProps) {
  const [shown, set] = useControllable(open, defaultOpen, onOpenChange)
  const id = useId(),
    anchor = useRef<HTMLButtonElement>(null),
    panel = useRef<HTMLDivElement>(null)
  const close = () => {
    set(false)
    anchor.current?.focus()
  }
  const [mounted, mount] = useState(false)
  useEffect(() => mount(true), [])
  const latest = useRef(set)
  useEffect(() => {
    latest.current = set
  })
  useEffect(() => {
    if (!shown || !mounted) return
    const host = anchor.current!,
      box = panel.current!
    box.style.colorScheme = getComputedStyle(host).colorScheme
    function layout() {
      const a = host.getBoundingClientRect()
      const w = box.offsetWidth,
        h = box.offsetHeight
      const x =
        align === "center" ? a.left + (a.width - w) / 2 : align === "end" ? a.right - w : a.left
      const flip = a.bottom + 8 + h > innerHeight && a.top > innerHeight - a.bottom
      box.style.left = Math.max(8, Math.min(innerWidth - w - 8, x)) + "px"
      box.style.top =
        Math.max(8, Math.min(innerHeight - h - 8, flip ? a.top - h - 8 : a.bottom + 8)) + "px"
      box.style.transformOrigin = flip ? "bottom" : "top"
    }
    function outside(e: Event) {
      if (!host.contains(e.target as Node) && !box.contains(e.target as Node)) latest.current(false)
    }
    layout()
    const resize = new ResizeObserver(layout)
    resize.observe(box)
    window.addEventListener("scroll", layout, true)
    window.addEventListener("resize", layout)
    document.addEventListener("pointerdown", outside, true)
    document.addEventListener("focusin", outside, true)
    const target = box.querySelector<HTMLElement>("input:enabled,button:enabled,a[href]") ?? box
    target.focus({ preventScroll: true })
    return () => {
      resize.disconnect()
      window.removeEventListener("scroll", layout, true)
      window.removeEventListener("resize", layout)
      document.removeEventListener("pointerdown", outside, true)
      document.removeEventListener("focusin", outside, true)
    }
  }, [shown, align, mounted])
  return (
    <>
      <Button
        {...triggerProps}
        aria-expanded={shown}
        aria-controls={shown ? id : undefined}
        aria-haspopup={role}
        ref={anchor}
        onClick={(e) => {
          triggerProps?.onClick?.(e)
          if (!e.defaultPrevented) set(!shown)
        }}
        onKeyDown={(e) => {
          triggerProps?.onKeyDown?.(e)
          if (!e.defaultPrevented && e.key === "ArrowDown") {
            e.preventDefault()
            set(true)
          }
        }}
      >
        {trigger}
      </Button>
      {shown &&
        mounted &&
        createPortal(
          <Glass
            role={role}
            ref={panel}
            tabIndex={-1}
            id={id}
            className={cx("lg-popup", className)}
            aria-label={
              label ?? (typeof trigger === "string" ? trigger : triggerProps?.["aria-label"])
            }
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.stopPropagation()
                close()
              }
              if (role === "menu") {
                if (e.key === "Tab") close()
                else moveFocus(e, "button:enabled")
              }
            }}
          >
            {typeof children === "function" ? children(close) : children}
          </Glass>,
          anchor.current?.closest("dialog") ?? document.body,
        )}
    </>
  )
}

export type Action = { label: string; icon?: ReactNode; disabled?: boolean; onSelect: () => void }
export function DropdownMenu({
  items,
  ...props
}: Omit<PopoverProps, "children" | "role"> & { items: Action[] }) {
  return (
    <Popover {...props} role="menu">
      {(close) =>
        items.map((item, i) => (
          <button
            key={i}
            type="button"
            role="menuitem"
            tabIndex={-1}
            disabled={item.disabled}
            onClick={() => {
              close()
              item.onSelect()
            }}
          >
            {item.icon}
            {item.label}
          </button>
        ))
      }
    </Popover>
  )
}

export function Command({
  items,
  placeholder = "Search…",
  empty = "No results",
  ...props
}: Omit<DialogProps, "children"> & { items: Action[]; placeholder?: string; empty?: ReactNode }) {
  const [query, search] = useState("")
  const [index, select] = useState(0)
  const id = useId()
  const matches = items.filter(
    (i) => !i.disabled && i.label.toLowerCase().includes(query.toLowerCase()),
  )
  const current = Math.min(index, matches.length - 1)
  return (
    <Dialog {...props}>
      {(close) => {
        const choose = (item: Action) => {
          close()
          search("")
          select(0)
          item.onSelect()
        }
        return (
          <>
            <SearchInput
              autoFocus
              aria-label={placeholder}
              placeholder={placeholder}
              role="combobox"
              aria-expanded
              aria-controls={id}
              aria-activedescendant={current >= 0 ? id + "-" + current : undefined}
              value={query}
              onValueChange={(v) => {
                search(v)
                select(0)
              }}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing || !matches.length) return
                if (e.key === "Enter") {
                  e.preventDefault()
                  choose(matches[current])
                }
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  e.preventDefault()
                  const next =
                    (current + (e.key === "ArrowUp" ? -1 : 1) + matches.length) % matches.length
                  select(next)
                  document.getElementById(id + "-" + next)?.scrollIntoView({ block: "nearest" })
                }
              }}
            />
            <div className="lg-commands" id={id} role="listbox" aria-label={placeholder}>
              {matches.map((item, i) => (
                <button
                  id={id + "-" + i}
                  type="button"
                  key={i}
                  role="option"
                  tabIndex={-1}
                  aria-selected={current === i}
                  onPointerMove={() => select(i)}
                  onClick={() => choose(item)}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
            {!matches.length && <p role="status">{empty}</p>}
          </>
        )
      }}
    </Dialog>
  )
}

export function Tooltip({
  content,
  children,
  className,
  ...props
}: Omit<HTMLAttributes<HTMLSpanElement>, "content"> & { content: ReactNode }) {
  const id = useId()
  const [hide, dismiss] = useState(false)
  return (
    <span
      className={cx("lg-tip", className)}
      tabIndex={0}
      aria-describedby={id}
      onFocus={() => dismiss(false)}
      onMouseEnter={() => dismiss(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") dismiss(true)
      }}
      {...props}
    >
      {children}
      <span
        className={useFinish() === "frosted" ? "lg-frosted" : undefined}
        hidden={hide}
        role="tooltip"
        id={id}
      >
        {content}
      </span>
    </span>
  )
}

export type ToastProps = Omit<OverlayProps, "trigger" | "children"> & {
  children: ReactNode
  duration?: number
  closeLabel?: string
}
export function Toast({
  children,
  duration = 4000,
  open,
  defaultOpen = true,
  onOpenChange,
  className,
  closeLabel = "Dismiss",
}: ToastProps) {
  const [shown, set] = useControllable(open, defaultOpen, onOpenChange)
  const [paused, pause] = useState(false)
  const change = useRef(set)
  useEffect(() => {
    change.current = set
  })
  useEffect(() => {
    if (!shown || paused || !duration) return
    const timer = setTimeout(() => change.current(false), duration)
    return () => clearTimeout(timer)
  }, [shown, paused, duration])
  return shown ? (
    <Glass
      className={cx("lg-toast", className)}
      onPointerEnter={() => pause(true)}
      onPointerLeave={() => pause(false)}
      onFocus={() => pause(true)}
      onBlur={() => pause(false)}
    >
      <span role="status">{children}</span>
      <IconButton variant="ghost" size="sm" aria-label={closeLabel} onClick={() => set(false)}>
        ×
      </IconButton>
    </Glass>
  ) : null
}
