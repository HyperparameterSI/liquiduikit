"use client"

import { useId, useRef, useState, type PointerEvent, type ReactNode } from "react"
import { Glass, type GlassProps } from "./glass.js"
import { clamp, cx, useLayout } from "./utils.js"

type Key = { label: string; color?: string }
export type ChartSeries = Key & { values: readonly number[] }
export type ChartSlice = Key & { value: number }
type Panel = Omit<GlassProps, "title" | "children"> & { title: string }
type Base = Panel & {
  height?: number
  showLegend?: boolean
  formatValue?: (value: number) => string
  emptyText?: string
}
export type SeriesChartProps = Base & { labels: readonly string[]; series: readonly ChartSeries[] }
export type LineChartProps = SeriesChartProps & { curve?: "smooth" | "linear" | "step" }
export type BarChartProps = SeriesChartProps & { stacked?: boolean }
export type RadarChartProps = SeriesChartProps & { max?: number }
export type PieChartProps = Base & {
  data: readonly ChartSlice[]
  innerRadius?: number
  centerLabel?: string
}
export type RadialChartProps = Base & { data: readonly ChartSlice[]; max?: number }
export type MetricCardProps = Panel & {
  value: string | number
  change?: number
  data?: readonly number[]
  lineColor?: string
}

const color = (item: Key, i: number) => item.color ?? `var(--lg-chart-${(i % 6) + 1})`
const number = (v: number) => (Number.isFinite(v) ? v : 0)
const positive = (v: number) => Math.max(0, number(v))
const tau = Math.PI * 2
type Point = [number, number]
const polar = (r: number, a: number): Point => [r * Math.sin(a), -r * Math.cos(a)]
const short = new Intl.NumberFormat("en", { notation: "compact", maximumSignificantDigits: 3 })
  .format
const exact = (v: number) => String(v)
function path(points: Point[], curve: LineChartProps["curve"] = "smooth") {
  let d = "M" + points[0]
  for (let i = 1; i < points.length; i++) {
    const [a, b] = points[i - 1],
      [x, y] = points[i]
    if (curve === "linear") d += "L" + points[i]
    else if (curve === "step") d += `H${x}V${y}`
    else {
      // Limit the tangent at extrema, so a smooth curve never overshoots the samples.
      const slope = (j: number) => {
        const prev = points[j - 1]?.[1],
          cur = points[j][1],
          next = points[j + 1]?.[1]
        if (prev == null) return next - cur
        if (next == null) return cur - prev
        return (cur - prev) * (next - cur) <= 0
          ? 0
          : (2 * (cur - prev) * (next - cur)) / (next - prev)
      }
      const dx = (x - a) / 3
      d += `C${a + dx},${b + slope(i - 1) / 3} ${x - dx},${y - slope(i) / 3} ${x},${y}`
    }
  }
  return d
}

function Gradient({ id, ink, solid }: { id: string; ink: string; solid?: boolean }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop stopColor={ink} stopOpacity={solid ? 1 : 0.55} />
      <stop offset="1" stopColor={ink} stopOpacity={solid ? 0.56 : 0.015} />
    </linearGradient>
  )
}

type Surface = {
  width: number
  height: number
  id: string
  active: number
}
type Plot = {
  art: ReactNode
  hit: (x: number, y: number) => number
  anchor?: number
}
type Detail = { label: string; rows: (ChartSlice & { color: string })[] }

// Keep one keyboard stop per chart. The slider represents the inspected data index.
function Frame({
  title,
  height = 176,
  showLegend = true,
  emptyText = "No data",
  formatValue = exact,
  count,
  detail,
  draw,
  legend,
  className,
  ...panel
}: Base & {
  count: number
  detail: (index: number) => Detail
  draw: (surface: Surface) => Plot
  legend: ReactNode
}) {
  const id = "lg-chart-" + useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const plot = useRef<HTMLDivElement>(null)
  const [width, resize] = useState(320)
  const [index, select] = useState(-1)
  useLayout(() => {
    const el = plot.current!
    // A hidden dialog can measure zero before opening. Keep a valid logical canvas.
    const update = () => resize(Math.max(el.clientWidth, 128))
    update()
    if (!window.ResizeObserver) return
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  const active = index < count ? index : -1
  const h = clamp(number(height), 96, 1000)
  const scene = count ? draw({ width, height: h, id, active }) : undefined
  const info = count ? detail(Math.max(0, active)) : undefined
  const read = (e: PointerEvent<HTMLDivElement>) => {
    if (!scene) return
    const box = e.currentTarget.getBoundingClientRect()
    if (!box.width || !box.height) return
    select(
      clamp(
        scene.hit(
          ((e.clientX - box.left) * width) / box.width,
          ((e.clientY - box.top) * h) / box.height,
        ),
        0,
        count - 1,
      ),
    )
  }
  return (
    <Glass {...panel} className={cx("lg-chart", className)}>
      <div className="lg-chart-title">{title}</div>
      <div
        ref={plot}
        className="lg-plot"
        style={{ height: h }}
        role={count ? "slider" : undefined}
        tabIndex={count ? 0 : undefined}
        aria-label={title}
        aria-valuemin={count ? 1 : undefined}
        aria-valuemax={count || undefined}
        aria-valuenow={count ? Math.max(0, active) + 1 : undefined}
        aria-valuetext={
          info &&
          [info.label, ...info.rows.map((row) => row.label + " " + formatValue(row.value))].join(
            ", ",
          )
        }
        onFocus={(e) => {
          if (count && e.currentTarget.matches(":focus-visible")) select(0)
        }}
        onBlur={() => select(-1)}
        onPointerMove={read}
        onPointerDown={read}
        onPointerCancel={() => select(-1)}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") select(-1)
        }}
        onKeyDown={(e) => {
          if (!count) return
          const next: Record<string, number> = {
            ArrowRight: active + 1,
            ArrowUp: active + 1,
            ArrowLeft: active - 1,
            ArrowDown: active - 1,
            Home: 0,
            End: count - 1,
            Escape: -1,
          }
          if (!(e.key in next)) return
          e.preventDefault()
          select(e.key === "Escape" ? -1 : clamp(next[e.key], 0, count - 1))
        }}
      >
        {scene ? (
          <svg
            aria-hidden="true"
            width="100%"
            height={h}
            viewBox={`0 0 ${width} ${h}`}
            preserveAspectRatio="none"
          >
            {scene.art}
          </svg>
        ) : (
          <span>{emptyText}</span>
        )}
        {active >= 0 && info && scene && (
          <Glass
            aria-hidden="true"
            className="lg-chart-tip"
            finish={panel.finish}
            radius={15}
            refraction={0}
            highlight={false}
            style={scene.anchor != null && scene.anchor < width / 2 ? { right: 5 } : { left: 5 }}
          >
            <strong>{info.label}</strong>
            {info.rows.map((row, j) => (
              <span key={j}>
                <i style={{ background: row.color }} />
                {row.label}
                <b>{formatValue(row.value)}</b>
              </span>
            ))}
          </Glass>
        )}
      </div>
      {!!count && showLegend && <div className="lg-legend">{legend}</div>}
    </Glass>
  )
}

type Track = ChartSeries & { color: string }
function Series({
  labels,
  series,
  draw,
  ...panel
}: SeriesChartProps & {
  draw: (surface: Surface, tracks: Track[]) => Plot
}) {
  const [hidden, hide] = useState<number[]>([])
  const rows = series.map((s, i) => ({ ...s, color: color(s, i) }))
  const visible = rows.filter((_, i) => !hidden.includes(i))
  const tracks = visible.length ? visible : rows
  return (
    <Frame
      {...panel}
      count={tracks.some((s) => s.values.length) ? labels.length : 0}
      detail={(i) => ({
        label: labels[i],
        rows: tracks.map((s) => ({ label: s.label, color: s.color, value: number(s.values[i]) })),
      })}
      draw={(surface) => draw(surface, tracks)}
      legend={rows.map((s, i) => {
        const on = tracks.includes(s)
        const key = (
          <>
            <i style={{ background: s.color }} />
            {s.label}
          </>
        )
        return rows.length === 1 ? (
          <span key={i}>{key}</span>
        ) : (
          <button
            type="button"
            key={i}
            aria-pressed={on}
            disabled={on && tracks.length === 1}
            onClick={() => hide(on ? [...hidden, i] : hidden.filter((index) => index !== i))}
          >
            {key}
          </button>
        )
      })}
    />
  )
}

function cartesian(
  { width: w, height: h, active, id }: Surface,
  tracks: Track[],
  labels: readonly string[],
  kind: "bar" | "area" | "line",
  curve?: LineChartProps["curve"],
  stacked = false,
): Plot {
  const bars = kind === "bar"
  const n = labels.length
  let min = 0,
    max = 0
  const offsets = labels.map(() => ({ up: 0, down: 0 }))
  const values = tracks.map((s) =>
    labels.map((_, i) => {
      const v = number(s.values[i])
      const side = v >= 0 ? "up" : "down"
      const base = stacked ? offsets[i][side] : 0
      const end = base + v
      offsets[i][side] = end
      min = Math.min(min, end)
      max = Math.max(max, end)
      return { base, end }
    }),
  )
  const rough = (max - min || 1) / 4
  const unit = 10 ** Math.floor(Math.log10(rough))
  const step = ([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => x * unit >= rough) ?? 10) * unit
  const lo = Math.floor(min / step),
    hi = Math.ceil((max || (min ? 0 : 1)) / step)
  const ticks = Array.from({ length: hi - lo + 1 }, (_, i) => (lo + i) * step)
  const left = Math.min(w * 0.26, Math.max(...ticks.map((t) => short(t).length)) * 7 + 8)
  const right = w - (bars ? 8 : Math.min(24, labels[n - 1].length * 4 + 2))
  const dx = (right - left) / Math.max(1, bars ? n : n - 1)
  const x = (i: number) => left + dx * (bars || n === 1 ? i + 0.5 : i)
  const y = (v: number) => 12 + ((h - 39) * (hi - v / step)) / (hi - lo)
  const intervals = Math.max(1, Math.min(n - 1, Math.floor((right - left) / 40)))
  const visibleLabels = new Set(
    Array.from({ length: intervals + 1 }, (_, i) => Math.round((i * (n - 1)) / intervals)),
  )
  const art = (
    <>
      {ticks.map((v, i) => (
        <g key={i}>
          <text x={0} y={y(v) + 4}>
            {short(v)}
          </text>
          <line
            className="lg-grid-line"
            x1={left}
            x2={right}
            y1={y(v)}
            y2={y(v)}
            strokeDasharray={v === 0 ? undefined : "3 4"}
          />
        </g>
      ))}
      {labels.map(
        (s, i) =>
          visibleLabels.has(i) && (
            <text key={i} x={x(i)} y={h - 4} textAnchor="middle">
              {s.length > 5 ? s.slice(0, 4) + "…" : s}
            </text>
          ),
      )}
      {active >= 0 && (
        <line
          className="lg-chart-guide"
          x1={x(active)}
          x2={x(active)}
          y1={8}
          y2={h - 26}
          strokeDasharray="3 3"
        />
      )}
      {tracks.map((track, j) => {
        const ink = track.color
        const gid = id + "-" + j
        const pts = values[j].map(({ end }, i): Point => [x(i), y(end)])
        const d = bars ? "" : path(pts, curve)
        const size = Math.min(40, (dx * 0.7) / (stacked ? 1 : tracks.length))
        return (
          <g key={j} className="lg-chart-series">
            <defs>
              <Gradient id={gid} ink={ink} solid={bars} />
            </defs>
            {bars ? (
              values[j].map(({ base, end }, i) => {
                const high = y(Math.max(base, end))
                const height = Math.abs(y(end) - y(base))
                const start = x(i) - size / 2 + (stacked ? 0 : (j - (tracks.length - 1) / 2) * size)
                const radius = Math.min(size * 0.4, stacked ? 2 : 6)
                return (
                  <rect
                    key={i}
                    x={start + size * 0.05}
                    y={high}
                    width={size * 0.9}
                    height={height}
                    rx={radius}
                    fill={`url(#${gid})`}
                    stroke={ink}
                    strokeWidth={height ? 0.8 : 0}
                    opacity={active < 0 || active === i ? 1 : 0.48}
                  />
                )
              })
            ) : (
              <>
                {kind === "area" && <path d={d + `V${y(0)}H${x(0)}Z`} fill={`url(#${gid})`} />}
                <path d={d} className="lg-chart-stroke" stroke={ink} />
                {pts.map(
                  ([px, py], i) =>
                    (i === active || n === 1 || (kind === "line" && dx >= 24)) && (
                      <circle
                        key={i}
                        cx={px}
                        cy={py}
                        r={i === active ? 5 : 3.2}
                        fill={ink}
                        stroke="var(--lg-chart-edge)"
                        strokeWidth={1.5}
                      />
                    ),
                )}
              </>
            )}
          </g>
        )
      })}
    </>
  )
  return { art, hit: (px) => Math.round((px - x(0)) / dx), anchor: x(active) }
}

export function AreaChart({ curve, ...props }: LineChartProps) {
  return (
    <Series {...props} draw={(s, tracks) => cartesian(s, tracks, props.labels, "area", curve)} />
  )
}
export function LineChart({ curve, ...props }: LineChartProps) {
  return (
    <Series {...props} draw={(s, tracks) => cartesian(s, tracks, props.labels, "line", curve)} />
  )
}
export function BarChart({ stacked, ...props }: BarChartProps) {
  return (
    <Series
      {...props}
      draw={(s, tracks) => cartesian(s, tracks, props.labels, "bar", undefined, stacked)}
    />
  )
}

export function RadarChart({ max, labels, ...props }: RadarChartProps) {
  return (
    <Series
      labels={labels.length >= 3 ? labels : []}
      {...props}
      draw={({ width: w, height: h, active }, tracks) => {
        const n = labels.length
        const r = Math.max(1, Math.min(w / 2 - 43, h / 2 - 22))
        const ceiling =
          positive(max ?? 0) ||
          tracks.reduce((m, s) => s.values.reduce((top, v) => Math.max(top, positive(v)), m), 0) ||
          1
        const point = (i: number, scale: number) => polar(r * scale, (tau * i) / n)
        const dots = (value: (i: number) => number) =>
          labels.map((_, i) => point(i, value(i))).join(" ")
        const art = (
          <g transform={`translate(${w / 2} ${h / 2})`}>
            {[0.25, 0.5, 0.75, 1].map((v) => (
              <polygon key={v} className="lg-grid-line" points={dots(() => v)} fill="none" />
            ))}
            {labels.map((s, i) => {
              const [x, y] = point(i, 1)
              const side = x > 2 ? "start" : x < -2 ? "end" : "middle"
              const [tx, ty] = polar(r + 12, (tau * i) / n)
              return (
                <g key={i}>
                  <line
                    x2={x}
                    y2={y}
                    className={active === i ? "lg-chart-guide" : "lg-grid-line"}
                  />
                  <text x={tx} y={ty + 4} textAnchor={side}>
                    {s.length > 5 ? s.slice(0, 4) + "…" : s}
                  </text>
                </g>
              )
            })}
            {tracks.map((s, j) => {
              const ratio = (i: number) => clamp(number(s.values[i]) / ceiling)
              return (
                <g key={j} className="lg-chart-series">
                  <polygon
                    points={dots(ratio)}
                    stroke={s.color}
                    fill={s.color}
                    fillOpacity=".22"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  {labels.map((_, i) => {
                    const [x, y] = point(i, ratio(i))
                    return (
                      <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r={active === i ? 5 : 3}
                        fill={s.color}
                        stroke="var(--lg-chart-edge)"
                        strokeWidth="1.2"
                      />
                    )
                  })}
                </g>
              )
            })}
          </g>
        )
        return {
          art,
          hit: (x, y) => Math.round((Math.atan2(x - w / 2, h / 2 - y) / tau + 1) * n) % n,
          anchor: w / 2 + point(active, 1)[0],
        }
      }}
    />
  )
}

function arc(radius: number, start: number, end: number) {
  return `M${polar(radius, start)}A${radius},${radius} 0 ${end - start > Math.PI ? 1 : 0} 1 ${polar(radius, end)}`
}

function Rings({
  data,
  max,
  innerRadius = 0.68,
  centerLabel = "Total",
  formatValue = exact,
  ...props
}: PieChartProps & {
  max?: number
}) {
  const radial = max !== undefined
  const rows = data.map((s, i) => ({ ...s, color: color(s, i), value: positive(s.value) }))
  const total = rows.reduce((a, b) => a + b.value, 0)
  const limit = positive(max ?? 0) || 100
  return (
    <Frame
      {...props}
      formatValue={formatValue}
      count={radial || total ? rows.length : 0}
      detail={(i) => ({
        label: radial ? rows[i].label + " / " + formatValue(limit) : rows[i].label,
        rows: [
          {
            ...rows[i],
            label: radial ? "" : Number(((rows[i].value / total) * 100).toFixed(1)) + "%",
          },
        ],
      })}
      legend={rows.map((s, i) => (
        <span key={i}>
          <i style={{ background: s.color }} />
          {s.label}
        </span>
      ))}
      draw={({ width: w, height: h, id, active }) => {
        const outer = Math.min(w, h) / 2 - 5
        const hole = outer * clamp(innerRadius, 0, 0.88)
        const band = (outer - (radial ? outer * 0.44 : hole)) / (radial ? rows.length : 1)
        const gap = Math.min(4, band * 0.25)
        const start = radial ? -0.375 * tau : 0
        let angle = 0
        const stops: number[] = []
        const selected = rows[Math.max(0, active)]
        const display = active < 0 && !radial ? formatValue(total) : formatValue(selected.value)
        const caption = active < 0 && !radial ? centerLabel : selected.label
        const art = (
          <g transform={`translate(${w / 2} ${h / 2})`}>
            {rows.map((s, i) => {
              const r = outer - band * (radial ? i + 0.5 : 0.5)
              const a = radial ? start : angle
              const size = radial ? 0.75 * tau * clamp(s.value / limit) : (tau * s.value) / total
              angle = a + size
              stops.push(angle)
              const width = radial ? band - gap : band
              const pad = radial || size >= tau ? 0 : Math.min(size * 0.08, 1.6 / r)
              const gid = id + "-" + i
              const d = arc(r, a + pad, Math.min(a + tau - 0.00001, angle - pad))
              return (
                <g
                  key={i}
                  className="lg-chart-series"
                  fill="none"
                  strokeLinecap={radial ? "round" : "butt"}
                  opacity={active < 0 || active === i ? 1 : 0.5}
                >
                  <defs>
                    <Gradient id={gid} ink={s.color} solid />
                  </defs>
                  {radial && (
                    <path
                      d={arc(r, start, -start)}
                      stroke="currentColor"
                      strokeOpacity=".12"
                      strokeWidth={width}
                    />
                  )}
                  {size > 0 && (
                    <>
                      <path d={d} stroke={`url(#${gid})`} strokeWidth={width} />
                      <path
                        d={arc(
                          r + width * 0.5 - 0.8,
                          a + pad,
                          Math.min(a + tau - 0.00001, angle - pad),
                        )}
                        stroke="var(--lg-chart-edge)"
                        strokeOpacity=".7"
                        strokeWidth="1.2"
                      />
                    </>
                  )}
                </g>
              )
            })}
            {(radial || innerRadius >= 0.42) && (
              <g textAnchor="middle">
                <text
                  className="lg-ring-value"
                  style={{
                    fontSize: Math.min(
                      25,
                      (radial ? outer * 0.9 : hole * 1.85) / Math.max(1, display.length * 0.62),
                    ),
                  }}
                  y={radial ? 3 : 2}
                >
                  {display}
                </text>
                <text y={20}>{caption.length > 10 ? caption.slice(0, 9) + "…" : caption}</text>
              </g>
            )}
          </g>
        )
        return {
          art,
          hit: (x, y) => {
            const dx = x - w / 2,
              dy = y - h / 2
            if (radial) return Math.floor((outer - Math.hypot(dx, dy)) / band)
            const angle = (Math.atan2(dx, -dy) + tau) % tau
            return stops.findIndex((end) => end > angle)
          },
        }
      }}
    />
  )
}

export function PieChart(props: PieChartProps) {
  return <Rings {...props} />
}
export function RadialChart({ max = 100, ...props }: RadialChartProps) {
  return <Rings {...props} max={max} />
}

export function MetricCard({
  title,
  value,
  change,
  data = [],
  lineColor = "var(--lg-chart-1)",
  className,
  ...panel
}: MetricCardProps) {
  const id = "lg-trend-" + useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const values = data.map(number)
  const lo = values.reduce((a, b) => Math.min(a, b), Infinity)
  const hi = values.reduce((a, b) => Math.max(a, b), -Infinity)
  const points = values.map((v, i): Point => [
    (i * 110) / Math.max(1, values.length - 1),
    hi === lo ? 22 : 38 - ((v - lo) * 32) / (hi - lo),
  ])
  const d = points.length > 1 ? path(points) : ""
  return (
    <Glass {...panel} className={cx("lg-chart lg-metric", className)}>
      <div className="lg-chart-title">{title}</div>
      <div className="lg-metric-data">
        <div>
          <strong>{value}</strong>
          {change != null && Number.isFinite(change) && (
            <span data-trend={Math.sign(change)}>
              {change > 0 ? "↗ " : change < 0 ? "↘ " : ""}
              {Math.abs(change)}%
            </span>
          )}
        </div>
        {d && (
          <svg aria-hidden="true" viewBox="-3 0 118 48">
            <defs>
              <Gradient id={id} ink={lineColor} />
            </defs>
            <path d={d + "V48H0Z"} fill={`url(#${id})`} />
            <path className="lg-chart-stroke" d={d} stroke={lineColor} />
            <circle
              cx={110}
              cy={points.at(-1)![1]}
              r="3.5"
              fill={lineColor}
              stroke="var(--lg-chart-edge)"
            />
          </svg>
        )}
      </div>
    </Glass>
  )
}
