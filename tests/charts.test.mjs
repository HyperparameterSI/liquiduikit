import { test } from "node:test"
import assert from "node:assert/strict"
import { createElement as h } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import {
  AreaChart,
  LineChart,
  BarChart,
  PieChart,
  RadarChart,
  RadialChart,
  MetricCard,
} from "@liquiduikit/react"

function render(type, props) {
  const html = renderToStaticMarkup(h(type, { title: "Sample", ...props }))
  assert.doesNotMatch(html, /NaN|Infinity|undefined|(?:width|rx|height)="-/)
  return html
}

test("chart geometry is finite on empty, zero and single samples", () => {
  for (const component of [AreaChart, LineChart, BarChart, RadarChart]) {
    assert.match(
      render(component, { labels: [], series: [], emptyText: "Nothing here" }),
      /Nothing here/,
    )
    for (const values of [[2], [0, 0, 0], [-12, 3, 10.5], [NaN, Infinity, 2]]) {
      render(component, {
        labels: values.map((_, i) => String(i)),
        series: [{ label: "A", values }],
      })
    }
  }
  assert.match(render(PieChart, { data: [{ label: "A", value: 0 }] }), /No data/)
  assert.match(
    render(PieChart, { data: [{ label: "A", value: 10 }], innerRadius: 0 }),
    /stroke-width="83"/,
  )
  render(RadialChart, {
    data: [
      { label: "A", value: 0 },
      { label: "B", value: 120 },
    ],
    max: 0,
  })
  render(MetricCard, { data: [5], value: "5" })
})

test("positive and negative bars stack independently at zero", () => {
  const html = render(BarChart, {
    stacked: true,
    labels: ["Day"],
    series: [3, -6, 1, -2].map((value, i) => ({ label: String(i), values: [value] })),
  })
  const bars = Array.from(
    html.matchAll(/<rect x="([^"]+)" y="([^"]+)" width="[^"]+" height="([^"]+)"/g),
    (m) => m.slice(1).map(Number),
  )
  assert.equal(bars.length, 4)
  assert.equal(new Set(bars.map(([x]) => x)).size, 1)
  for (const [top, bottom] of [
    [2, 0],
    [0, 1],
    [1, 3],
  ])
    assert.ok(Math.abs(bars[top][1] + bars[top][2] - bars[bottom][1]) < 1e-6)
})
