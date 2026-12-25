# Liquid UI

**English** · [简体中文](./README.zh-CN.md)

Liquid UI is a collection of 65 liquid glass components for React 18.2 and 19. Use `GlassProvider` to share settings across components or add a standalone `Lens` to your own surfaces. The library ships as ES modules with TypeScript declarations and a single stylesheet. React and React DOM are its only runtime dependencies.

## Preview and installation

To run the showcase locally, use Node.js 22.12+ and pnpm 10. Run these commands from the repository root.

```sh
pnpm install
pnpm dev
```

Download the package from **Installation** in the showcase, or run `pnpm archive` to create `public/liquiduikit-react-0.1.0.tgz`. Copy the archive to the root of your React project and install it there.

```sh
pnpm add ./liquiduikit-react-0.1.0.tgz
```

Import the stylesheet once at your application's entry point.

```tsx
import "@liquiduikit/react/styles.css"
```

| Framework | Recommended entry point | Notes |
| --- | --- | --- |
| Next.js App Router | `app/layout.tsx` | Put interactive examples in a Client Component. See the [working example](examples/next/app/page.jsx). |
| Vite React | `src/main.tsx` | Import the stylesheet directly. The showcase in this repository uses Vite. |
| TanStack Start | `src/routes/__root.tsx` | Import the stylesheet directly, or import `@liquiduikit/react/styles.css?url` and add the URL to `head`'s `links` array. The `/kit` route in `liquidui` uses the packaged library. |
| React Router | `app/root.tsx` | In Framework Mode, load the stylesheet in the root module. |
| Laravel | `resources/js/app.tsx` | Use Vite and the Inertia React adapter. |
| Astro | `src/pages/index.astro` | Enable `@astrojs/react` and add `client:load` to interactive components. |

## Usage

Place the controls over a textured background and choose a foreground color with enough contrast. This example uses white text. You can also use any glass component without a `GlassProvider`.

```tsx
"use client"

import { useState } from "react"
import { Button, GlassProvider, Slider, Switch } from "@liquiduikit/react"

export function SoundControls() {
  const [enabled, setEnabled] = useState(true)
  const [volume, setVolume] = useState(60)
  return (
    <GlassProvider blur={4} tint={0.12} refraction={1}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, color: "white" }}>
        <Switch aria-label="Sound" checked={enabled} onCheckedChange={setEnabled} />
        <Slider aria-label="Volume" value={volume} onValueChange={setVolume} disabled={!enabled} />
        <Button onClick={() => setVolume(60)}>Reset volume</Button>
      </div>
    </GlassProvider>
  )
}
```

Native inputs accept standard attributes such as `name`, `required`, and `disabled`.

- For values, use `value`, `defaultValue`, and `onValueChange`.
- For checked states, use `checked`, `defaultChecked`, and `onCheckedChange`.
- Control `Toggle` with `pressed` and dialogs with `open` and `onOpenChange`.

Browse all examples in [demos.tsx](docs/demos.tsx). If you copy an example that uses icons, install `lucide-react` separately.

## Charts and metrics

Try the interactive charts in [Clear](https://liquiduikit.com/kit#charts) or [Frosted](https://liquiduikit.com/kit/frosted#charts). Charts use native SVG and the library's `Glass` component. They adapt to the width of their container and require no additional charting library.

```tsx
import { AreaChart, GlassProvider, MetricCard } from "@liquiduikit/react"

export function Visits() {
  return (
    <GlassProvider finish="frosted">
      <MetricCard title="Visitors" value="1,432" change={9.6} data={[60, 72, 70, 98]} />
      <AreaChart
        title="Visits over time"
        labels={["Mon", "Tue", "Wed", "Thu"]}
        series={[
          { label: "Mobile", values: [60, 72, 70, 98] },
          { label: "Desktop", values: [42, 35, 51, 66] },
        ]}
      />
    </GlassProvider>
  )
}
```

`AreaChart`, `LineChart`, `BarChart`, and `RadarChart` accept `labels` and `series`. Each series has a `label`, an array of `values` in label order, and an optional `color`. Supply one number per label. Missing values render as zero.

- For area and line charts, set `curve` to `smooth`, `linear`, or `step`.
- For bar charts, enable `stacked` to stack positive and negative values separately.
- For radar charts, supply at least three axes and use `max` to set the upper bound.

`PieChart` and `RadialChart` accept a `data` array. Each item has a `label`, a nonnegative `value`, and an optional `color`. Set `innerRadius={0}` for a solid pie. Radial charts measure progress against a shared `max` of 100 by default.

Tap or hover to inspect values. With the chart focused, use the arrow keys, Home, End, and Escape. Select a series in the legend to show or hide it. Use `formatValue` to format readings, `height` to size the plot, and `emptyText` to set the empty state. Override `--lg-chart-1` through `--lg-chart-6` on the chart to customize its palette.

## Audio and video players

Open the [media showcase](https://liquiduikit.com/kit#media) to switch between Clear and Frosted or select the folder icon to play a local file.

```tsx
import { AudioPlayer, VideoPlayer } from "@liquiduikit/react"
import "@liquiduikit/react/styles.css"

export function Players() {
  return (
    <>
      <VideoPlayer lang="en" title="Sunset" src="/film.mp4" poster="/sunset.webp">
        <track kind="captions" src="/film.vtt" srcLang="en" label="English" />
      </VideoPlayer>
      <AudioPlayer lang="en" title="Afterglow" artist="Artist" src="/track.m4a" cover="/cover.webp" finish="frosted" />
    </>
  )
}
```

Replace the example paths with your own media files. Both players preload only metadata by default and support native media events. The `ref` points to the underlying `HTMLVideoElement` or `HTMLAudioElement`. Use `className` and `style` on the player wrapper.

- Video plays inline by default and supports WebVTT captions and browser fullscreen controls.
- For audio, pass evenly spaced amplitude samples normalized to the range 0–1 as `waveform`. Omit it for a standard progress bar.
- Drag the seek bar, or focus it and press the left or right arrow key to seek five seconds at a time. The audio player also supports ten-second skips in either direction and single-track looping.

Decoding, autoplay, volume control, and fullscreen support depend on the browser and device.

## Frosted glass

Choose **Frosted** in the showcase or append `?finish=frosted` to the preview URL. The default finish is **Clear**. Frosted adds fine grain, soft inner shadows, and diffuse reflections. A blue-violet highlight follows the pointer across glass buttons.

```tsx
import { Button, GlassProvider, Select } from "@liquiduikit/react"
import "@liquiduikit/react/styles.css"

export function Example() {
  return (
    <GlassProvider finish="frosted">
      <Button>Download</Button>
      <Select aria-label="City"><option>Paris</option><option>Kyoto</option></Select>
      <Button finish="clear">Preview</Button>
    </GlassProvider>
  )
}
```

You can also set `finish="frosted"` directly on a `Button`, `Glass`, or `ScrollArea`. The frosted finish defaults to 18px of blur and 0.45 refraction. It follows the CSS `color-scheme` for light and dark backgrounds. Override `--lg-frost-ink` to change the text color. Set `--lg-grain: none` to disable the embedded noise texture for a smoother surface or a strict Content Security Policy (CSP).

## Glass settings and browser support

| Prop | Values | Effect |
| --- | --- | --- |
| `finish` | `clear` or `frosted` | Selects the glass finish. |
| `blur` | 0–60 | Sets the backdrop blur in pixels. Low values work well for lenses. |
| `tint` | 0–1 | Controls the intensity of the white tint. |
| `refraction` | 0–2 | Controls edge refraction. Set to 0 to disable the displacement map. |
| `highlight` | Boolean | Updates reflections as the pointer moves. |
| `radius` | Number or CSS length | Sets the corner radius on `Glass` only. |

Override CSS variables such as `--lg-accent`, `--lg-focus`, `--lg-switch`, `--lg-blur`, and `--lg-tint` globally. For custom surfaces, wrap content in `Glass` or place a `Lens` inside a rounded element with the `lg-surface` class. Text and form controls remain native DOM elements.

### Rendering and accessibility

- **Chromium** uses an SVG backdrop filter. As a surface approaches the viewport, the library generates a displacement map for its rounded edges with Canvas and caches it. If your CSP blocks `data:` images, set `refraction={0}`.
- **Safari and Firefox** use CSS backdrop blur, saturation, edge highlights, and shadows.
- The stylesheet respects preferences for reduced motion, reduced transparency, and high contrast. Check readability against your actual content because the library does not sample background brightness.

### Forms and scrolling

- **Select** uses the same glass finish for the field and its single-select dropdown. Navigate with the arrow keys, type to jump to an option, press Enter to confirm, or press Escape to cancel. Native `option` and `optgroup` elements, form submission, and reset are preserved. Adjust the menu with `--lg-select-fill` and `--lg-select-text`. Multiple selections and multi-row lists use the browser's native control.
- **Combobox** shares the glass menu with `Select` and accepts free text. Use the arrow keys and Enter to pick a suggestion, or press Escape to keep what you typed. Set `toggleLabel` to give the menu button an accessible name.
- **DatePicker** opens a glass calendar. Select the heading to choose a month and year. Use the arrow keys to move between dates, Page Up or Page Down to change months, and Shift with either key to change years. Press Enter to confirm or Escape to cancel. Dates use `YYYY-MM-DD`. The picker supports `min`, `max`, `step`, `required`, and form reset. Set `lang="zh-CN"` for a Chinese calendar and customize colors with `--lg-date-fill` and `--lg-date-text`.
- **ColorPicker** opens a glass panel. Drag across the color field, adjust the hue, or enter HEX or RGB values. Use the arrow keys for fine adjustments and hold Shift for larger steps. `onValueChange` returns a lowercase `#rrggbb` value as you adjust the color. Press Escape to restore the original color, or press Enter or select the checkmark to confirm. The eyedropper is available in secure contexts where the browser supports `EyeDropper`. Pass custom presets via `swatches` or an empty array to hide them. Use `--lg-color-fill` and `--lg-color-text` to style the panel.
- **ScrollArea** shows draggable glass thumbs when content overflows horizontally or vertically. Set the panel dimensions with `style`. Both `ref` and `onScroll` target the inner scroll container. Customize the thumb with `--lg-scroll-fill`. In forced colors mode, the browser uses native scrollbars.
- **Dialogs** require a modern browser with `HTMLDialogElement` support.

## Development and testing

- `pnpm build` builds `dist/`, the distributable archive, the API reference, and `site-dist/`.
- `pnpm test` checks the public API, server rendering, and standalone compilation of every example, then runs the Playwright interaction tests. It uses the system installation of Chrome by default. Set `CHROME_CHANNEL` to switch channels.
- `pnpm archive && pnpm --dir examples/next install && pnpm --dir examples/next build` verifies the Next.js App Router example. If you rebuild the archive without changing its version, use the `pnpm add` command below to refresh its integrity hash.

After editing components or examples, run the following commands to update the `/kit` page in the neighboring `liquidui` project. The site uses the archive in its own `public/` directory and can build independently of this repository.

```sh
pnpm archive
pnpm --dir examples/next add ../../public/liquiduikit-react-0.1.0.tgz
node scripts/sync-site.mjs ../liquidui
pnpm --dir ../liquidui add ./public/liquiduikit-react-0.1.0.tgz
pnpm --dir ../liquidui build
```

[Design research and 100 reference projects](REFERENCES.md) · [Background artwork and generation prompts](ARTWORK.md) · [MIT license](LICENSE)
