---
name: liquid-ui-kit
description: Build or update React interfaces with Liquid UI Kit (@liquiduikit/react), including Clear and Frosted glass, forms, overlays and accessible controls. Use for Liquid UI Kit setup, component selection, styling, migration or debugging in React projects. 适用于 Liquid UI Kit 的液态玻璃、轻磨砂组件接入与交互调试。
---

# Liquid UI Kit

Use the named exports of `@liquiduikit/react`. This is the React package, separate from the site's older shadcn registry. Keep existing business logic, form names, validation, data bindings and routing when replacing a control.

## Integrate into the target app

- Inspect the app workspace, React versions, package manager and existing style entry. The kit needs React and React DOM 18.2+ or 19. Reuse an installed version if available. In the kit source repository, follow its local import conventions.
- For a new dependency, the website's Skill ZIP includes the React tarball under `assets/` next to this file. If absent, look for the project's downloaded tarball or use the download at [Installation](https://liquiduikit.com/kit#installation). Keep the archive at a stable project-relative path such as `vendor/` before adding it to the target package. For example, use `pnpm add ./vendor/liquiduikit-react-0.1.0.tgz` with the actual filename. Avoid dependencies on the developer's personal skill directory. Do not assume a registry release.
- Load `import "@liquiduikit/react/styles.css"` once. In Vite use `src/main.tsx`, in Next.js App Router use `app/layout.tsx` and put state and handlers inside a client component. In TanStack Start use the root route, or import `@liquiduikit/react/styles.css?url` and append its stylesheet link to the existing head links. For React Router framework mode use `app/root.tsx`, for Laravel with Inertia React use the Vite app entry, and hydrate interactive Astro React islands with `client:load`.

## Choose the controls

Search [components.md](references/components.md) for the relevant component headings. Each has selected prop types and the actual gallery example. Check the installed declarations for inherited props or version differences. Some examples use optional Lucide icons. Prefer the app's icons if it already has them.

- For a preset, use `Select` with native `option` children. Multiple or multi-row selects use native rendering. For editable suggestions, use `Combobox options={strings}`. For actions, use `DropdownMenu`.
- Use `DatePicker` for local YYYY-MM-DD strings and `lang="zh-CN"` for a Chinese calendar. `ColorPicker` emits lowercase #rrggbb as the color changes. Keep preview changes reversible until confirmation.
- Pick controlled or uncontrolled state per field. Use `value` with `onValueChange`, `checked` with `onCheckedChange` for Switch and Checkbox, `pressed` with `onPressedChange` for Toggle, and `open` with `onOpenChange` for controlled overlays. Label fields and icon-only actions. Give ScrollArea a bounded viewport so its thumb can appear.

## Visualize statistics

Use MetricCard for a headline, percentage change and optional sparkline. AreaChart, BarChart, LineChart and RadarChart take ordered `labels` and `series` of `{ label, values, color? }`. Align every series to the labels, preserve units and clarify missing measurements before charting them. Use `stacked` only for additive bars and a common `max` for comparable radar profiles. PieChart and RadialChart take nonnegative `data` of `{ label, value, color? }`. Use a pie for shares of one total and radial rings for goals. These components already draw a Glass surface. Check narrow screens, legends and the keyboard readout. No chart dependency is needed.

## Play media

Use VideoPlayer for inline video with an optional poster and WebVTT track. Use AudioPlayer with an optional cover, artist and waveform. Replace the gallery’s /media/ URLs with the app’s assets. Omit waveform unless you have evenly spaced amplitudes normalized to 0–1 for that recording. Both players forward refs and media events to the native element. Apply className and style to the frame. Check playback, seeking, keyboard controls and the local browser’s fullscreen support.

## Apply and verify the material

Scope `<GlassProvider finish="clear">` or `<GlassProvider finish="frosted">` around related controls, including popup triggers. The provider renders no layout element. Use `Glass` for a custom surface. Button, Glass and ScrollArea also support local finish overrides. Tune blur in CSS pixels (0–60), tint (0–1) and refraction (0–2). Use `refraction={0}` for CSS-only rendering. Check foreground contrast over actual backgrounds and keep the kit's focus and reduced-motion styles.

Run the project's applicable checks. For forms, exercise selection, keyboard dismissal, reset and submission. For overlays, check clipping and focus return at a narrow width. For SSR, verify hydration and avoid reading browser globals while rendering.
