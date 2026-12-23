"use client"
import { useState, type KeyboardEvent } from "react"
import { createPortal } from "react-dom"
import { useAnchoredPanel } from "./anchored-panel.js"
import type { InputProps } from "./fields.js"
import { Glass } from "./glass.js"
import { PickerField, type PickerPanelProps } from "./picker-field.js"
import { Chevron } from "./option-list.js"
import { changeInput, clamp, useLayout } from "./utils.js"

// A date field stores calendar days, independent of time zones and daylight saving.
const day = 86400000
const date = (n: number) => new Date(n * day)
const iso = (n: number) => date(n).toISOString().slice(0, 10)
function parse(value: string, fallback: number) {
  const n = Date.parse(value) / day
  return /^\d{4}-\d\d-\d\d$/.test(value) && Number.isInteger(n) && iso(n) === value ? n : fallback
}
function localToday() {
  const now = new Date()
  return Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / day)
}
function shift(n: number, months: number) {
  const d = date(n)
  const current = d.getUTCDate()
  d.setUTCMonth(d.getUTCMonth() + months + 1, 0)
  return d.setUTCDate(Math.min(current, d.getUTCDate())) / day
}
function format(lang: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(lang, { calendar: "gregory", timeZone: "UTC", ...options }).format
}

type View = "days" | "months" | "years"
function Calendar({ anchor, field, id, lang, close }: PickerPanelProps) {
  const panel = useAnchoredPanel(anchor, close, Infinity, 318)
  const today = localToday()
  const selected = parse(field.value, NaN)
  const min = parse(field.min, Date.parse("0001-01-01") / day)
  const max = parse(field.max, Date.parse("9999-12-31") / day)
  const [cursor, move] = useState(() => clamp(Number.isNaN(selected) ? today : selected, min, max))
  const [view, setView] = useState<View>("days")
  const days = view === "days",
    years = view === "years"
  const month = date(cursor).getUTCMonth()
  const year = date(cursor).getUTCFullYear()
  const first = cursor - date(cursor).getUTCDate() + 1
  const start = first - date(first).getUTCDay()
  const firstYear = Math.floor((year - 1) / 12) * 12 + 1
  const page = days ? 1 : years ? 144 : 12
  const pageStart = days ? first : shift(first, (years ? (firstYear - year) * 12 : 0) - month)
  const zh = /^zh/i.test(lang)
  const headings = {
    days: zh ? ["上个月", "下个月"] : ["Previous month", "Next month"],
    months: zh ? ["上一年", "下一年"] : ["Previous year", "Next year"],
    years: zh ? ["前十二年", "后十二年"] : ["Previous 12 years", "Next 12 years"],
  }
  const title = days
    ? format(lang, { year: "numeric", month: "long" })(date(cursor))
    : years
      ? firstYear + " – " + (firstYear + 11)
      : String(year)
  const weekday = format(lang, { weekday: zh ? "narrow" : "short" })
  const full = format(lang, { dateStyle: "full" })
  const shortMonth = format(lang, { month: "short" })
  const columns = days ? 7 : 3
  // Let the browser resolve min/max/step, including the defaultValue step base.
  const probe = field.cloneNode() as HTMLInputElement
  function allowed(n: number) {
    if (n < min || n > max) return false
    probe.value = iso(n)
    return probe.validity.valid
  }
  function same(a: number, b: number) {
    if (days) return a === b
    return (
      date(a).getUTCFullYear() === date(b).getUTCFullYear() &&
      (years || date(a).getUTCMonth() === date(b).getUTCMonth())
    )
  }
  function finish(value?: string) {
    if (value !== undefined && field.value !== value) {
      changeInput(field, value)
      field.dispatchEvent(new Event("change", { bubbles: true }))
    }
    close()
    anchor.focus({ preventScroll: true })
  }
  function jump(n: number) {
    move(clamp(n, min, max))
  }
  useLayout(() => {
    const root = panel.current!
    if (root.querySelector(".lg-date-head")?.contains(document.activeElement)) return
    const current = root.querySelector<HTMLButtonElement>('[data-current="true"]')
    current?.focus({ preventScroll: true })
    const scroller = root.querySelector<HTMLElement>("[data-lg-scroll]")!
    if (current && scroller.scrollHeight > scroller.clientHeight) {
      const row = current.getBoundingClientRect(),
        box = scroller.getBoundingClientRect()
      if (row.top < box.top) scroller.scrollTop += row.top - box.top
      if (row.bottom > box.bottom) scroller.scrollTop += row.bottom - box.bottom
    }
  }, [cursor, view, panel])

  function navigate(e: KeyboardEvent) {
    const index = days ? cursor - start : years ? year - firstYear : month
    const offsets: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowUp: -columns,
      ArrowDown: columns,
      Home: -(index % columns),
      End: columns - 1 - (index % columns),
    }
    if (e.key === "PageUp" || e.key === "PageDown") {
      jump(shift(cursor, (e.key === "PageUp" ? -1 : 1) * (days && e.shiftKey ? 12 : page)))
    } else if (Object.hasOwn(offsets, e.key)) {
      const delta = offsets[e.key]
      jump(days ? cursor + delta : shift(cursor, delta * (years ? 12 : 1)))
    } else return
    e.preventDefault()
    e.stopPropagation()
  }

  function cell(i: number) {
    const n = days ? start + i : shift(cursor, years ? (firstYear + i - year) * 12 : i - month)
    const d = date(n)
    const span = years ? 12 : 1
    const begin = days ? n : shift(pageStart, i * span)
    const disabled = days ? !allowed(n) : begin > max || shift(begin, span) <= min
    const active = same(n, cursor)
    const label = days ? full(d) : years ? String(firstYear + i) : shortMonth(d)
    return (
      <div key={i} role="gridcell" aria-selected={same(n, selected)}>
        <button
          type="button"
          aria-label={label}
          aria-current={days && n === today ? "date" : undefined}
          aria-disabled={disabled || undefined}
          data-current={active}
          data-outside={days && d.getUTCMonth() !== month}
          tabIndex={active ? 0 : -1}
          onClick={() => {
            if (disabled) return
            if (days) finish(iso(n))
            else {
              jump(n)
              setView(years ? "months" : "days")
            }
          }}
        >
          {days ? d.getUTCDate() : label}
        </button>
      </div>
    )
  }
  function arrow(direction: -1 | 1) {
    const previous = direction < 0
    return (
      <button
        type="button"
        aria-label={headings[view][previous ? 0 : 1]}
        disabled={previous ? pageStart <= min : shift(pageStart, page) > max}
        onClick={() => jump(shift(cursor, direction * page))}
      >
        <Chevron />
      </button>
    )
  }
  return createPortal(
    <Glass
      className="lg-floating lg-date-panel"
      ref={panel}
      id={id}
      lang={lang}
      role="dialog"
      aria-label={zh ? "选择日期" : "Choose date"}
      onKeyDown={(e) => {
        if (e.key === "Tab") {
          const stops = e.currentTarget.querySelectorAll("button:enabled:not([tabindex='-1'])")
          if (e.target === stops[e.shiftKey ? 0 : stops.length - 1]) {
            close()
            anchor.focus({ preventScroll: true })
          }
        }
        if (e.key === "Escape") {
          e.preventDefault()
          e.stopPropagation()
          finish()
        }
      }}
    >
      <div data-lg-scroll="">
        <div className="lg-date-head">
          <button
            type="button"
            aria-live="polite"
            onClick={() => setView(days ? "months" : years ? "days" : "years")}
          >
            {title}
            <Chevron />
          </button>
          <div>
            {arrow(-1)}
            {arrow(1)}
          </div>
        </div>
        <div
          role="grid"
          aria-label={title}
          className="lg-date-grid"
          data-view={view}
          onKeyDown={navigate}
          key={title}
        >
          {days && (
            <div role="row">
              {Array.from({ length: 7 }, (_, i) => (
                <span key={i} role="columnheader">
                  {weekday(date(start + i))}
                </span>
              ))}
            </div>
          )}
          {Array.from({ length: days ? 6 : 4 }, (_, row) => (
            <div role="row" key={row}>
              {Array.from({ length: columns }, (_, i) => cell(row * columns + i))}
            </div>
          ))}
        </div>
        <div className="lg-date-foot">
          <button type="button" disabled={!field.value} onClick={() => finish("")}>
            {zh ? "清除" : "Clear"}
          </button>
          <button type="button" disabled={!allowed(today)} onClick={() => finish(iso(today))}>
            {zh ? "今天" : "Today"}
          </button>
        </div>
      </div>
    </Glass>,
    anchor.closest("dialog") ?? document.body,
  )
}

export type DatePickerProps = InputProps
export function DatePicker(props: DatePickerProps) {
  return (
    <PickerField
      {...props}
      kind="date"
      renderPanel={(panel) => <Calendar {...panel} />}
      renderValue={(value, lang) =>
        value
          ? format(lang, { year: "numeric", month: "2-digit", day: "2-digit" })(
              date(parse(value, 0)),
            )
          : props.placeholder || (lang.startsWith("zh") ? "选择日期" : "Choose date")
      }
      trailing={
        props.trailing ?? (
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden
          >
            <rect x="3" y="5" width="18" height="16" rx="4" />
            <path d="M7.5 3v4m9-4v4M3 10h18M8 14h1m3 0h1m3 0h.1M8 17h1m3 0h.1" />
          </svg>
        )
      }
    />
  )
}
