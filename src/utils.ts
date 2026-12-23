import { useEffect, useLayoutEffect, useState, type CSSProperties } from "react"

export const useLayout = typeof window === "undefined" ? useEffect : useLayoutEffect
export const cx = (...classes: (string | false | undefined)[]) => classes.filter(Boolean).join(" ")
export const clamp = (n: number, min = 0, max = 1) => Math.max(min, Math.min(max, n))
export type Style = CSSProperties & Record<`--lg-${string}`, string | number>

export function useControllable<T>(value: T | undefined, initial: T, change?: (next: T) => void) {
  const [local, set] = useState(initial)
  function update(next: T) {
    if (value === undefined) set(next)
    change?.(next)
  }
  return [value === undefined ? local : value, update] as const
}
export type Choice = { value: string; label: React.ReactNode; disabled?: boolean }

export function moveFocus(e: React.KeyboardEvent, selector: string) {
  const elements = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(selector))
  const index = elements.indexOf(e.target as HTMLElement)
  const rtl = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1
  const offsets: Record<string, number> = {
    ArrowRight: rtl,
    ArrowLeft: -rtl,
    ArrowUp: -1,
    ArrowDown: 1,
    Home: -index,
    End: elements.length - 1 - index,
  }
  if (!(e.key in offsets) || !elements.length) return
  e.preventDefault()
  const item = elements[(index + offsets[e.key] + elements.length) % elements.length]
  item.focus()
  return item
}

// Use the native setter so React observes a single edit, even for controlled inputs.
export function changeInput(input: HTMLInputElement, value: string) {
  if (input.value === value) return
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!
  setter.call(input, value)
  input.dispatchEvent(new Event("input", { bubbles: true }))
}
