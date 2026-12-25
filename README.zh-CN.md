# Liquid UI

[English](./README.md) · **简体中文**

面向 React 18.2 和 19 的液态玻璃控件。65 个组件、一个共享的 GlassProvider 和可独立使用的 Lens。TypeScript、ESM 和一份 CSS。运行时只需要 React 与 React DOM。

## 预览和安装

在本仓库运行以下命令。建议使用 Node 22.12+ 和 pnpm 10。

```sh
pnpm install
pnpm dev
```

在预览页通过 Installation 下载压缩包，也可以运行 `pnpm archive`，得到 `public/liquiduikit-react-0.1.0.tgz`。在已有的 React 项目中安装该文件。以下命令假设压缩包已放在目标项目根目录。

```sh
pnpm add ./liquiduikit-react-0.1.0.tgz
```

全局引入一次样式。框架入口见下表。

```tsx
import "@liquiduikit/react/styles.css"
```

| 项目 | 推荐入口 | 注意事项 |
| --- | --- | --- |
| Next.js App Router | app/layout.tsx | 交互示例放在客户端组件中。[可运行示例](examples/next/app/page.jsx) |
| Vite React | src/main.tsx | 直接引入 CSS。本仓库展示页基于 Vite。 |
| TanStack Start | src/routes/__root.tsx | 直接引入 CSS 或导入 styles.css?url 并放入 head 的 links。liquidui 的 /kit 路由使用已打包的库。 |
| React Router | app/root.tsx | 使用框架模式时在根模块加载样式。 |
| Laravel | resources/js/app.tsx | 使用 Vite 和 Inertia React 适配器。 |
| Astro | src/pages/index.astro | 先启用 @astrojs/react，在交互组件上使用 client:load。 |

## 用法

把下面的控件放在有纹理的背景上，并根据背景设置前景色。示例默认使用白色文字。玻璃组件可以在没有 Provider 的情况下独立使用。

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
        <Switch aria-label="声音" checked={enabled} onCheckedChange={setEnabled} />
        <Slider aria-label="音量" value={volume} onValueChange={setVolume} disabled={!enabled} />
        <Button onClick={() => setVolume(60)}>重置音量</Button>
      </div>
    </GlassProvider>
  )
}
```

可以给原生输入控件传递 name、required、disabled 等属性。状态接口使用 value / defaultValue / onValueChange，布尔选择控件使用 checked / defaultChecked / onCheckedChange。Toggle 通过 pressed 管理。对话框通过 open 和 onOpenChange 管理。所有示例在 [demos.tsx](docs/demos.tsx)，可复制片段中含图标时请另装 lucide-react。

## 图表与指标

在 `/kit#charts` 或 `/kit/frosted#charts` 打开交互示例。图表使用原生 SVG 和组件库的 Glass，随父容器宽度调整，不需要额外的图表依赖。

```tsx
import { AreaChart, GlassProvider, MetricCard } from "@liquiduikit/react"

export function Visits() {
  return (
    <GlassProvider finish="frosted">
      <MetricCard title="访客" value="1,432" change={9.6} data={[60, 72, 70, 98]} />
      <AreaChart
        title="访问趋势"
        labels={["周一", "周二", "周三", "周四"]}
        series={[
          { label: "移动端", values: [60, 72, 70, 98] },
          { label: "桌面端", values: [42, 35, 51, 66] },
        ]}
      />
    </GlassProvider>
  )
}
```

- AreaChart、LineChart、BarChart 和 RadarChart 接受 labels 与 series。每组传入 label、与横轴逐项对应的 values 和可选的 color。每个标签都应有有效的数值，缺项按 0 绘制。面积和折线可设置 curve 为 smooth、linear 或 step。柱状图用 stacked 开启正负分开堆叠。雷达图至少需要三个维度，max 指定上限。
- PieChart 与 RadialChart 使用 data，每项含 label、非负 value 和可选的 color。内径比例 innerRadius 设为 0 可显示实心饼图。径向图按共同目标 max 计算进度，默认值为 100。
- 点按或悬停查看数值，聚焦后可用方向键、Home、End 和 Escape 操作。点击系列图例切换显示。通过 formatValue 自定义读数，height 调整绘图区高度，emptyText 指定空状态。可在图表上设置 --lg-chart-1 至 --lg-chart-6 配色。

## 音视频播放

在 [音视频展示页](https://liquiduikit.com/kit#media) 切换通透和轻磨砂，或点文件夹试播本地文件。

```tsx
import { AudioPlayer, VideoPlayer } from "@liquiduikit/react"
import "@liquiduikit/react/styles.css"

export function Players() {
  return (
    <>
      <VideoPlayer lang="zh-CN" title="日落" src="/film.mp4" poster="/sunset.webp">
        <track kind="captions" src="/film.vtt" srcLang="zh" label="中文" />
      </VideoPlayer>
      <AudioPlayer lang="zh-CN" title="余晖" artist="演奏者" src="/track.m4a" cover="/cover.webp" finish="frosted" />
    </>
  )
}
```

- 将示例路径换成项目里的媒体资源。两个组件默认只预载元数据，支持原生媒体事件。ref 分别指向 HTMLVideoElement 和 HTMLAudioElement，className 和 style 用于播放器外框。
- 视频默认行内播放，支持 WebVTT 字幕和浏览器提供的全屏模式。音频可选传入等间隔、归一化到 0 到 1 的振幅数组 waveform，省略时显示普通进度条。
- 拖动进度条或聚焦后按左右方向键，每次跳转 5 秒。音频另有前后跳转 10 秒和单曲循环。实际解码、自动播放、音量调整和全屏能力取决于浏览器与设备。

## 轻磨砂主题

在展示页点击「轻磨砂」，或通过 `?finish=frosted` 直接预览。默认使用原有的通透玻璃。磨砂款给表面加上细颗粒、柔和的内阴影和雾面反光，玻璃按钮还带有随指针移动的蓝紫色光。

```tsx
import { Button, GlassProvider, Select } from "@liquiduikit/react"
import "@liquiduikit/react/styles.css"

export function Example() {
  return (
    <GlassProvider finish="frosted">
      <Button>Download</Button>
      <Select aria-label="城市"><option>Paris</option><option>Kyoto</option></Select>
      <Button finish="clear">Preview</Button>
    </GlassProvider>
  )
}
```

单个 Button、Glass、ScrollArea 也可以直接传 `finish="frosted"`。默认磨砂模糊为 18px，折射为 0.45。通过 CSS 的 `color-scheme` 适配明暗底色，可用 `--lg-frost-ink` 覆盖文字颜色。严格 CSP 下或需要光滑表面时，可设 `--lg-grain: none` 关闭内嵌噪点纹理。

## 材质与兼容性

| 选项 | 范围 | 用途 |
| --- | --- | --- |
| finish | clear / frosted | 通透玻璃或轻磨砂 |
| blur | 0–60 | 背景模糊像素，低值适合透镜 |
| tint | 0–1 | 额外的白色着色强度 |
| refraction | 0–2 | 边缘折射强度，设为 0 关闭位移图 |
| highlight | 布尔值 | 在指针移动时更新反光 |
| radius | 数值或 CSS 长度 | Glass 独有的圆角配置 |

全局可以覆盖 `--lg-accent`、`--lg-focus`、`--lg-switch`、`--lg-blur`、`--lg-tint` 等变量。可用 Glass 包裹自定义内容，或在具有 lg-surface 类名及圆角的元素内插入 Lens。正文和表单始终保留原生 DOM。

- Chromium 通过 Canvas 生成并缓存圆角边缘的位移图，使用 SVG 背景滤镜。仅在进入可视区域附近时创建。严格 CSP 下如果禁止 data: 图片，可设置 refraction={0}。
- Safari 和 Firefox 使用 CSS 背景模糊、饱和度、边缘高光与阴影。减少动效、减少透明度和高对比度偏好有各自的 CSS 规则。背景亮度不会自动采样，请在真实内容上检查可读性。
- Select 单选下拉菜单使用与输入框相同的玻璃材质，支持方向键、首字母定位、回车确认和 Escape 取消。保留原生 option、optgroup、表单提交和重置。可通过 `--lg-select-fill` 和 `--lg-select-text` 调整菜单底色和文字颜色。
- Combobox 与 Select 共用玻璃菜单，可输入任意文本，按方向键和回车选取候选项，或按 Escape 保留输入。用 `toggleLabel` 设置展开按钮的无障碍名称。
- DatePicker 使用玻璃日历，点击标题可选择月份和年份。方向键移动日期，Page Up / Page Down 翻月，按住 Shift 可翻年，Enter 确认，Escape 取消。日期值为 `YYYY-MM-DD`，支持 `min`、`max`、`step`、`required` 和表单重置。设置 `lang="zh-CN"` 显示中文日历，可用 `--lg-date-fill` 和 `--lg-date-text` 调整颜色。
- ColorPicker 使用玻璃面板。拖动色板、调整色相，或输入 HEX 和 RGB 色值。方向键微调，按住 Shift 加大步长。选择时实时触发 `onValueChange`，返回小写的 `#rrggbb`。按 Escape 恢复原色，按回车或点对勾确认。在支持 EyeDropper 的安全上下文中可用吸管取色。传入 `swatches` 自定义预设色，传空数组隐藏预设。用 `--lg-color-fill` 和 `--lg-color-text` 调整面板底色与文字颜色。
- ScrollArea 在内容溢出时显示可拖动的玻璃滑块，支持横向和纵向滚动。用 `style` 设置面板尺寸，`ref` 和 `onScroll` 指向内部滚动容器。可用 `--lg-scroll-fill` 调整滑块底色。启用系统强制配色时使用原生滚动条。
- Select 多选或多行列表保留浏览器原生控件。对话框依赖现代浏览器的 HTMLDialogElement。

## 开发与验证

- `pnpm build` 构建 dist/、公开安装包、类型文档和 site-dist/。
- `pnpm test` 核对公开 API、服务端渲染、所有示例的独立编译，并运行 Playwright 交互测试。默认使用系统 Chrome，设置 CHROME_CHANNEL 可切换。
- `pnpm archive && pnpm --dir examples/next install && pnpm --dir examples/next build` 验证 Next.js 的应用路由。修改同一版本的安装包后，使用下方命令让 pnpm 刷新压缩包校验值。
- 修改组件和示例的源文件后，可按下列步骤更新相邻网站的 /kit 页面。网站只依赖自身 public 下的安装包，构建时无需检出本仓库。

```sh
pnpm archive
pnpm --dir examples/next add ../../public/liquiduikit-react-0.1.0.tgz
node scripts/sync-site.mjs ../liquidui
pnpm --dir ../liquidui add ./public/liquiduikit-react-0.1.0.tgz
pnpm --dir ../liquidui build
```

[设计调研与 100 个参考项目](REFERENCES.md) · [背景图与生成提示词](ARTWORK.md) · [MIT](LICENSE)
