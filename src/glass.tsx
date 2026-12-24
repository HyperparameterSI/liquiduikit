"use client"
import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react"
import { lensMap } from "./optics.js"
import { cx, clamp, type Style } from "./utils.js"

export interface Material {
  /** Surface finish. Defaults to the original clear lens. */
  finish?: "clear" | "frosted"
  /** Background blur in CSS pixels. */
  blur?: number
  /** Strength of the white layer, from 0 to 1. */
  tint?: number
  /** Edge displacement, 0 to 2. Use 0 for CSS only. */
  refraction?: number
  /** Pointer-following specular light. */
  highlight?: boolean
}
const options = createContext<Material>({})
export function GlassProvider({ children, ...settings }: Material & { children?: ReactNode }) {
  const parent = useContext(options)
  return <options.Provider value={{ ...parent, ...settings }}>{children}</options.Provider>
}

export function useFinish(local?: Material["finish"]) {
  const inherited = useContext(options)
  return local ?? inherited.finish ?? "clear"
}

export function Lens(props: Material) {
  const inherited = useContext(options)
  const {
    finish = inherited.finish ?? "clear",
    blur = inherited.blur,
    tint = inherited.tint,
    refraction = inherited.refraction ?? (finish === "frosted" ? 0.45 : 1),
    highlight = inherited.highlight ?? true,
  } = props
  const surface = useRef<HTMLSpanElement>(null)
  const id = "lg-" + useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const [map, setMap] = useState<{ url: string; depth: number }>()
  const enabled = refraction > 0

  useEffect(() => {
    const el = surface.current
    if (
      !el ||
      !enabled ||
      !window.ResizeObserver ||
      !window.CSS?.supports("backdrop-filter", "url(#lens)") ||
      !/Chrome|Chromium/.test(navigator.userAgent)
    )
      return
    const watch = new ResizeObserver(() => {
      const { offsetWidth: w, offsetHeight: h } = el
      if (!w || !h) return
      const corner = getComputedStyle(el).borderTopLeftRadius
      const radius = parseFloat(corner) * (corner.includes("%") ? Math.min(w, h) / 100 : 1)
      const url = lensMap(w, h, radius)
      if (url) setMap({ url, depth: Math.min(w * 0.68, h * 0.68, 32) })
    })
    if (!window.IntersectionObserver) {
      watch.observe(el)
      return () => watch.disconnect()
    }
    const visible = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) watch.observe(el)
        else watch.unobserve(el)
      },
      { rootMargin: "100px" },
    )
    visible.observe(el)
    return () => {
      visible.disconnect()
      watch.disconnect()
    }
  }, [enabled])

  useEffect(() => {
    const el = surface.current,
      host = el?.parentElement
    if (!el || !host || !highlight) return
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    let pending = 0
    function shine(e: PointerEvent) {
      if (motion.matches) return
      cancelAnimationFrame(pending)
      pending = requestAnimationFrame(() => {
        const rect = host!.getBoundingClientRect()
        const x = e.clientX - rect.left,
          y = e.clientY - rect.top
        el!.style.setProperty("--lg-light", x + "px " + y + "px")
        const dx = x / rect.width - 0.5,
          dy = y / rect.height - 0.5
        if (finish === "frosted") el!.style.setProperty("--lg-drift", dx * 22 + "%")
        el!.style.setProperty("--lg-angle", Math.atan2(dy, dx) + "rad")
        if (host!.classList.contains("lg-press")) {
          host!.style.setProperty("--lg-offset", dx * 7 + "px " + dy * 6 + "px")
        }
      })
    }
    const reset = () => {
      cancelAnimationFrame(pending)
      el?.style.removeProperty("--lg-drift")
    }
    host.addEventListener("pointermove", shine, { passive: true })
    host.addEventListener("pointerleave", reset)
    return () => {
      host.removeEventListener("pointermove", shine)
      host.removeEventListener("pointerleave", reset)
      reset()
    }
  }, [highlight, finish])

  const style: Style = {}
  if (blur != null) style["--lg-blur"] = clamp(blur, 0, 60) + "px"
  if (tint != null) style["--lg-tint"] = clamp(tint)
  if (enabled && map) style["--lg-map"] = "url(#" + id + ")"
  return (
    <span
      aria-hidden="true"
      className={cx("lg-lens", finish === "frosted" && "lg-frosted", highlight && "lg-shine")}
      ref={surface}
      style={style}
    >
      {enabled && map && (
        <svg width="0" height="0" focusable="false">
          <defs>
            <filter
              id={id}
              x="0%"
              y="0%"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
            >
              <feImage
                href={map.url}
                x="0"
                y="0"
                width="100%"
                height="100%"
                preserveAspectRatio="none"
                result="normal"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="normal"
                scale={clamp(refraction, 0, 2) * map.depth}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}
    </span>
  )
}

export type GlassProps = HTMLAttributes<HTMLDivElement> & Material & { radius?: number | string }
export const Glass = forwardRef<HTMLDivElement, GlassProps>(function Glass(
  { className, children, style, radius, finish, blur, tint, refraction, highlight, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx("lg-surface lg-glass", className)}
      style={{ borderRadius: radius, ...style }}
      {...rest}
    >
      <Lens finish={finish} blur={blur} tint={tint} refraction={refraction} highlight={highlight} />
      {children}
    </div>
  )
})
