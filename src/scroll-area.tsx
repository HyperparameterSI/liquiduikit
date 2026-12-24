"use client"
import { forwardRef, useImperativeHandle, useRef, type PointerEvent } from "react"
import { Glass, Lens, type GlassProps } from "./glass.js"
import { clamp, cx, useLayout } from "./utils.js"

type Axis = "x" | "y"

// Read the scroll range on resize. Scrolling only updates the thumb's translation.
function measure(view: HTMLElement, rail: HTMLElement) {
  const y = rail.dataset.axis === "y"
  const extent = y ? view.scrollHeight : view.scrollWidth
  const visible = y ? view.clientHeight : view.clientWidth
  const range = extent - visible
  rail.toggleAttribute("data-overflow", range > 0)
  if (range <= 0) return () => {}
  const length = y ? rail.clientHeight : rail.clientWidth
  const rtl = !y && getComputedStyle(view).direction === "rtl"
  const thumb = rail.firstElementChild as HTMLElement
  const size = clamp((length * visible) / extent, Math.min(24, length / 2), length)
  thumb.style[y ? "height" : "width"] = size + "px"
  return () => {
    const position = y ? view.scrollTop : rtl ? range + view.scrollLeft : view.scrollLeft
    const offset = clamp(position / range) * (length - size)
    thumb.style.transform = `translate${y ? "Y" : "X"}(${offset}px)`
  }
}

function Rail({
  axis,
  refraction,
  finish,
}: { axis: Axis } & Pick<GlassProps, "refraction" | "finish">) {
  const grab = useRef(0)
  const y = axis === "y"
  const start = y ? "top" : "left"
  const size = y ? "height" : "width"

  function move(e: PointerEvent<HTMLSpanElement>) {
    const rail = e.currentTarget
    if (!rail.hasPointerCapture(e.pointerId)) return
    const view = rail.closest<HTMLElement>(".lg-scroll-viewport")!
    const rect = rail.getBoundingClientRect()
    const travel = rect[size] - rail.firstElementChild!.getBoundingClientRect()[size]
    if (travel <= 0) return
    const progress = clamp(((y ? e.clientY : e.clientX) - rect[start] - grab.current) / travel)
    if (y) view.scrollTop = progress * (view.scrollHeight - view.clientHeight)
    else {
      const rtl = getComputedStyle(view).direction === "rtl"
      view.scrollLeft = (rtl ? progress - 1 : progress) * (view.scrollWidth - view.clientWidth)
    }
  }

  function down(e: PointerEvent<HTMLSpanElement>) {
    if (e.button !== 0 || !e.isPrimary) return
    e.preventDefault()
    const rail = e.currentTarget
    rail.closest<HTMLElement>(".lg-scroll-viewport")!.focus({ preventScroll: true })
    const thumb = rail.firstElementChild!.getBoundingClientRect()
    const offset = (y ? e.clientY : e.clientX) - thumb[start]
    grab.current = offset >= 0 && offset <= thumb[size] ? offset : thumb[size] / 2
    rail.setPointerCapture(e.pointerId)
    move(e)
  }

  return (
    <span className="lg-scroll-rail" data-axis={axis} onPointerDown={down} onPointerMove={move}>
      <span className="lg-scroll-thumb">
        <Lens highlight={false} finish={finish} refraction={refraction} />
      </span>
    </span>
  )
}

export const ScrollArea = forwardRef<HTMLDivElement, GlassProps>(function ScrollArea(
  {
    className,
    children,
    style,
    radius,
    finish,
    blur,
    tint,
    refraction,
    highlight,
    tabIndex = 0,
    ...props
  },
  ref,
) {
  const viewport = useRef<HTMLDivElement>(null)
  const controls = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => viewport.current!, [])

  useLayout(() => {
    if (!window.ResizeObserver) return
    const view = viewport.current!
    const bars = controls.current!
    view.setAttribute("data-ready", "")
    let updates: Array<() => void>
    function scroll() {
      for (const update of updates) update()
    }
    function resize() {
      bars.style.setProperty("--lg-port-height", view.clientHeight + "px")
      updates = Array.from(bars.children, (rail) => measure(view, rail as HTMLElement))
      scroll()
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(view)
    observer.observe(content.current!)
    view.addEventListener("scroll", scroll, { passive: true })
    return () => {
      observer.disconnect()
      view.removeEventListener("scroll", scroll)
      view.removeAttribute("data-ready")
    }
  }, [props.dir])

  const named = props["aria-label"] || props["aria-labelledby"]
  return (
    <Glass
      className={cx("lg-scroll", className)}
      style={style}
      radius={radius}
      finish={finish}
      blur={blur}
      tint={tint}
      refraction={refraction}
      highlight={highlight}
    >
      <div
        ref={viewport}
        className="lg-scroll-viewport"
        role={named ? "region" : undefined}
        tabIndex={tabIndex}
        {...props}
      >
        {/* Sticky controls keep wheel and trackpad input inside the native scrollport. */}
        <div ref={controls} className="lg-scroll-controls" aria-hidden="true">
          <Rail axis="y" refraction={refraction} finish={finish} />
          <Rail axis="x" finish={finish} refraction={refraction} />
        </div>
        <div className="lg-scroll-content" ref={content}>
          {children}
        </div>
      </div>
    </Glass>
  )
})
