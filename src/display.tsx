"use client"
import { Children, useState, type ComponentPropsWithoutRef as Props, type ReactNode } from "react"
import { Button, IconButton } from "./controls.js"
import { Glass, useFinish, Lens, type GlassProps } from "./glass.js"
import { cx, clamp, useControllable, type Style } from "./utils.js"

export function Card({
  title,
  footer,
  children,
  ...props
}: Omit<GlassProps, "title"> & { title?: ReactNode; footer?: ReactNode }) {
  return (
    <Glass {...props} className={cx("lg-card", props.className)}>
      {title && <h3>{title}</h3>}
      {children}
      {footer && <footer>{footer}</footer>}
    </Glass>
  )
}
export function Avatar({
  src,
  alt,
  fallback,
  size = 44,
  className,
  style,
  ...props
}: Props<"span"> & { src?: string; alt: string; fallback?: ReactNode; size?: number }) {
  const [failed, fail] = useState<string>()
  return (
    <span
      role="img"
      aria-label={alt}
      {...props}
      className={cx("lg-surface lg-avatar", className)}
      style={{ width: size, height: size, fontSize: size * 0.37, ...style }}
    >
      <Lens />
      {src && src !== failed ? (
        <img src={src} alt="" onError={() => fail(src)} />
      ) : (
        (fallback ??
        alt
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((w) => w[0])
          .join("")
          .toUpperCase())
      )}
    </span>
  )
}
export function AvatarGroup({
  children,
  limit = 4,
  className,
  ...props
}: Props<"div"> & { limit?: number }) {
  const nodes = Children.toArray(children)
  return (
    <div className={cx("lg-avatars", className)} {...props}>
      {nodes.slice(0, limit)}
      {nodes.length > limit && (
        <Avatar alt={"+" + (nodes.length - limit)} fallback={"+" + (nodes.length - limit)} />
      )}
    </div>
  )
}
export function Badge({
  children,
  className,
  tone = "glass",
  ...props
}: Props<"span"> & { tone?: "glass" | "positive" | "negative" | "accent" }) {
  return (
    <span className={cx("lg-surface lg-badge", "lg-" + tone + "-tone", className)} {...props}>
      <Lens />
      {children}
    </span>
  )
}
export function Chip({
  children,
  onRemove,
  removeLabel = "Remove",
  ...props
}: Props<"span"> & { onRemove?: () => void; removeLabel?: string }) {
  return (
    <Badge {...props} className={cx("lg-chip", props.className)}>
      {children}
      {onRemove && (
        <button type="button" aria-label={removeLabel} onClick={onRemove}>
          ×
        </button>
      )}
    </Badge>
  )
}
export function Kbd({ children, className, ...props }: Props<"kbd">) {
  return (
    <kbd className={cx("lg-surface lg-kbd", className)} {...props}>
      <Lens />
      {children}
    </kbd>
  )
}
export function Alert({
  title,
  children,
  ...props
}: Omit<GlassProps, "title"> & { title?: ReactNode }) {
  return (
    <Glass role="alert" {...props} className={cx("lg-alert", props.className)}>
      {title && <strong>{title}</strong>}
      {children}
    </Glass>
  )
}
export function Empty({
  icon,
  title,
  children,
  ...props
}: Omit<GlassProps, "title"> & { title: ReactNode; icon?: ReactNode }) {
  return (
    <Glass {...props} className={cx("lg-empty", props.className)}>
      {icon}
      <strong>{title}</strong>
      {children}
    </Glass>
  )
}
export function Separator({
  vertical,
  className,
  ...props
}: Props<"div"> & { vertical?: boolean }) {
  return (
    <div
      className={cx("lg-separator", className)}
      role="separator"
      aria-orientation={vertical ? "vertical" : "horizontal"}
      {...props}
    />
  )
}
export function Spinner({ className, ...props }: Props<"span">) {
  return (
    <span role="status" aria-label="Loading" className={cx("lg-spinner", className)} {...props} />
  )
}
export function Skeleton({ className, ...props }: Props<"div">) {
  return <div aria-hidden className={cx("lg-skeleton", className)} {...props} />
}

export type ProgressProps = Props<"div"> & { value: number; max?: number }
function meter(value: number, max: number) {
  return {
    role: "progressbar",
    "aria-valuemin": 0,
    "aria-valuemax": max,
    "aria-valuenow": clamp(value, 0, max),
  }
}
export function Progress({ value, max = 100, className, ...props }: ProgressProps) {
  return (
    <div className={cx("lg-progress", className)} {...meter(value, max)} {...props}>
      <div style={{ width: clamp(value / max) * 100 + "%" }} />
    </div>
  )
}
export function ProgressRing({ value, max = 100, className, children, ...props }: ProgressProps) {
  const p = clamp(value / max) * 100
  return (
    <div className={cx("lg-surface lg-ring", className)} {...meter(value, max)} {...props}>
      <Lens />
      <svg aria-hidden viewBox="0 0 42 42">
        <circle cx="21" cy="21" r="18" />
        <circle
          cx="21"
          cy="21"
          r="18"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={100 - p}
        />
      </svg>
      {children ?? Math.round(p) + "%"}
    </div>
  )
}

export function Table({ children, className, ...props }: Props<"table">) {
  return (
    <Glass className="lg-table-wrap">
      <table className={cx("lg-table", className)} {...props}>
        {children}
      </table>
    </Glass>
  )
}

export function AspectRatio({
  ratio = 16 / 9,
  style,
  ...props
}: Props<"div"> & { ratio?: number }) {
  return (
    <div {...props} style={{ position: "relative", width: "100%", aspectRatio: ratio, ...style }} />
  )
}

export function Collapsible({
  title,
  children,
  className,
  ...props
}: Omit<Props<"details">, "title"> & { title: ReactNode }) {
  return (
    <details
      className={cx("lg-details lg-surface", useFinish() === "frosted" && "lg-frosted", className)}
      {...props}
    >
      <summary>
        {title}
        <span aria-hidden />
      </summary>
      <div>{children}</div>
    </details>
  )
}
export function Accordion({
  items,
  multiple = false,
  defaultValue,
  className,
  ...props
}: Omit<Props<"div">, "defaultValue"> & {
  items: { title: ReactNode; content: ReactNode }[]
  multiple?: boolean
  defaultValue?: number
}) {
  const [active, set] = useState<number[]>(defaultValue == null ? [] : [defaultValue])
  return (
    <div className={cx("lg-accordion", className)} {...props}>
      {items.map((item, i) => (
        <Collapsible
          key={i}
          title={item.title}
          open={active.includes(i)}
          onToggle={(e) => {
            const open = e.currentTarget.open
            set((list) =>
              open
                ? list.includes(i)
                  ? list
                  : multiple
                    ? [...list, i]
                    : [i]
                : list.filter((v) => v !== i),
            )
          }}
        >
          {item.content}
        </Collapsible>
      ))}
    </div>
  )
}

export function Carousel({
  children,
  className,
  previousLabel = "Previous",
  nextLabel = "Next",
  index,
  defaultIndex = 0,
  onIndexChange,
  ...props
}: GlassProps & {
  index?: number
  defaultIndex?: number
  onIndexChange?: (i: number) => void
  previousLabel?: string
  nextLabel?: string
}) {
  const nodes = Children.toArray(children)
  const [i, set] = useControllable(index, defaultIndex, onIndexChange)
  const step = (by: number) => set((i + by + nodes.length) % nodes.length)
  return (
    <Glass
      role="region"
      aria-roledescription="carousel"
      className={cx("lg-carousel", className)}
      {...props}
    >
      <IconButton aria-label={previousLabel} onClick={() => step(-1)} disabled={nodes.length < 2}>
        ‹
      </IconButton>
      <div aria-live="polite" key={i}>
        {nodes[i]}
      </div>
      <IconButton aria-label={nextLabel} onClick={() => step(1)} disabled={nodes.length < 2}>
        ›
      </IconButton>
    </Glass>
  )
}
export function Breadcrumb({
  items,
  className,
  ...props
}: Props<"nav"> & { items: { label: ReactNode; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className={cx("lg-surface lg-breadcrumb", className)} {...props}>
      <Lens />
      {items.map((item, i) => (
        <span key={i} aria-current={i === items.length - 1 ? "page" : undefined}>
          {i > 0 && <span aria-hidden>›</span>}
          {item.href ? <a href={item.href}>{item.label}</a> : item.label}
        </span>
      ))}
    </nav>
  )
}
export function Pagination({
  page,
  defaultPage = 1,
  count,
  onPageChange,
  className,
  previousLabel = "Previous",
  nextLabel = "Next",
  ...props
}: Props<"nav"> & {
  page?: number
  defaultPage?: number
  count: number
  onPageChange?: (n: number) => void
  previousLabel?: string
  nextLabel?: string
}) {
  const [current, set] = useControllable(page, defaultPage, onPageChange)
  const start = Math.max(1, Math.min(count - 2, current - 1))
  return (
    <nav aria-label="Pagination" className={cx("lg-surface lg-pages", className)} {...props}>
      <Lens />
      <IconButton
        size="sm"
        variant="ghost"
        aria-label={previousLabel}
        onClick={() => set(current - 1)}
        disabled={current <= 1}
      >
        ‹
      </IconButton>
      {Array.from({ length: Math.min(3, count) }, (_, i) => (
        <Button
          key={start + i}
          size="sm"
          aria-current={current === start + i ? "page" : undefined}
          variant={current === start + i ? "glass" : "ghost"}
          onClick={() => set(start + i)}
        >
          {start + i}
        </Button>
      ))}
      <IconButton
        size="sm"
        variant="ghost"
        aria-label={nextLabel}
        onClick={() => set(current + 1)}
        disabled={current >= count}
      >
        ›
      </IconButton>
    </nav>
  )
}

export function Steps({
  items,
  current,
  className,
  ...props
}: Props<"ol"> & { items: ReactNode[]; current: number }) {
  return (
    <ol className={cx("lg-steps", className)} {...props}>
      {items.map((label, i) => (
        <li
          key={i}
          aria-current={i === current ? "step" : undefined}
          data-done={i < current}
          style={{ "--lg-step": i + 1 } as Style}
        >
          <Badge tone={i <= current ? "accent" : "glass"}>{i < current ? "✓" : i + 1}</Badge>
          {label}
        </li>
      ))}
    </ol>
  )
}
