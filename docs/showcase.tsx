import { useEffect, useState, useRef, type ReactNode } from "react"
import {
  Layers,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  ChartSpline,
  CirclePlay,
  FolderOpen,
  ChevronDown,
  ChevronRight,
  CodeXml,
  Command,
  Sparkles,
  Download,
  Image as ImageIcon,
  Languages,
  LayoutGrid,
  List,
  Menu,
  Moon,
  Palette,
  RotateCcw,
  Search,
  Sun,
  Zap,
  Rocket,
  MountainSnow,
  Route,
  Boxes,
  CircleSlash,
  X,
} from "lucide-react"
import {
  AudioPlayer,
  VideoPlayer,
  Button,
  Glass,
  GlassProvider,
  Lens,
  SearchInput,
  Select,
  Slider,
} from "../src/index.js"
import { charts, players, catalog, scenes, sceneNames, type Entry, type Scene } from "./catalog"
import drop from "./drop.svg"
import "../src/styles.css"
import "./showcase.css"

import { Code, type T } from "./code"
import { SkillGuide } from "./skill"
import { chinese } from "./chinese"

const repo = "https://github.com/HyperparameterSI/liquiduikit"
const chartExamples = charts.flatMap((item) =>
  item.id === "metric-card" ? [0, 1, 2].map((index) => ({ item, index })) : [{ item, index: 0 }],
)
const guides = [
  { id: "introduction", en: "Introduction", zh: "简介", Icon: BookOpen },
  { id: "installation", en: "Installation", zh: "安装", Icon: Download },
  { id: "skill", en: "AI Skill", zh: "AI 技能", Icon: Sparkles },
  { id: "theming", en: "Theming", zh: "主题", Icon: Palette },
]
const marks = [CircleSlash, Zap, MountainSnow, Boxes, Route, Rocket]
const templates = [
  [
    "Next.js",
    "app/layout.tsx",
    "App Router",
    "Add the client directive to interactive examples.",
    "在交互示例顶部添加客户端指令。",
  ],
  [
    "Vite",
    "src/main.tsx",
    "React",
    "Use the React template and import the stylesheet once.",
    "使用 React 模板，全局引入一次样式。",
  ],
  [
    "TanStack Start",
    "src/routes/__root.tsx",
    "Root route",
    "Add the stylesheet URL to the links array in head().",
    "在 head() 返回的 links 数组中加入样式地址。",
  ],
  [
    "Laravel",
    "resources/js/app.tsx",
    "Inertia + React",
    "Use the React starter kit with the Laravel Vite plugin.",
    "使用 React 版启动套件和 Laravel Vite 插件。",
  ],
  [
    "React Router",
    "app/root.tsx",
    "Framework mode",
    "Import the CSS in your root module.",
    "在根路由模块引入样式。",
  ],
  [
    "Astro",
    "src/pages/index.astro",
    "@astrojs/react",
    "Enable @astrojs/react and hydrate the example island.",
    "启用 @astrojs/react，为交互组件启用客户端水合。",
  ],
]
const pkg = "liquiduikit-react-0.1.0.tgz"
const defaultMaterial = { blur: 3, tint: 13, refraction: 100 }

function Github() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.14c-3.21.7-3.89-1.36-3.89-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.18 1.77 1.18 1.03 1.76 2.7 1.25 3.36.95.1-.75.4-1.25.73-1.54-2.57-.29-5.27-1.28-5.27-5.7 0-1.25.45-2.28 1.18-3.09-.12-.29-.52-1.46.12-3.04 0 0 .96-.31 3.16 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.64 1.58.24 2.75.12 3.04.73.81 1.18 1.84 1.18 3.09 0 4.43-2.7 5.41-5.28 5.7.41.36.78 1.07.78 2.15v3.14c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  )
}
function Modal({
  title,
  children,
  close,
}: {
  title: string
  children: ReactNode
  close: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const node = ref.current!
    node.showModal()
    node.querySelector("input")?.focus()
    return () => node.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      className="kit-modal liquid-scrollable"
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="kit-sheet kit-pane">
        <Lens blur={26} refraction={0.75} />
        <div className="kit-row">
          <h2>{title}</h2>
          <button aria-label="Close" onClick={close} className="kit-action">
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
type Background = Scene | "mixed"
function ScenePicker({
  value,
  set,
  t,
  gallery,
}: {
  value?: Background
  set: (scene?: Background) => void
  t: T
  gallery: boolean
}) {
  const [open, toggle] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const outside = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) toggle(false)
    }
    document.addEventListener("pointerdown", outside)
    document.addEventListener("focusin", outside)
    return () => {
      document.removeEventListener("pointerdown", outside)
      document.removeEventListener("focusin", outside)
    }
  }, [open])
  return (
    <div
      className="kit-picker"
      ref={ref}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false)
          ref.current?.querySelector("button")?.focus()
        }
      }}
    >
      <button
        className="kit-action kit-bg kit-pane"
        aria-label={t("Background", "背景")}
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        <Lens blur={14} />
        <ImageIcon />
        <span>{t("Background", "背景")}</span>
        <ChevronDown />
      </button>
      {open && (
        <Glass className="kit-tray kit-pane" blur={28}>
          <button
            className="kit-action"
            onClick={() => {
              set()
              toggle(false)
            }}
          >
            <RotateCcw />
            {t("Default background", "默认背景")}
          </button>
          {sceneNames.map((s) => (
            <button
              className="kit-choice"
              title={s}
              aria-label={s}
              aria-pressed={value === s}
              key={s}
              style={{ backgroundImage: "url(" + scenes[s] + ")" }}
              onClick={() => {
                set(s)
                toggle(false)
              }}
            >
              {value === s && <Check />}
            </button>
          ))}
          {gallery && (
            <button
              className="kit-action"
              aria-pressed={value === "mixed"}
              onClick={() => {
                set("mixed")
                toggle(false)
              }}
            >
              <LayoutGrid />
              {t("Individual backgrounds", "独立预览背景")}
              {value === "mixed" && <Check />}
            </button>
          )}
        </Glass>
      )}
    </div>
  )
}

function MediaDemo({
  item,
  zh,
  t,
  show,
}: {
  item: Entry
  zh: boolean
  t: T
  show: (item: Entry) => void
}) {
  const [file, setFile] = useState<{ src: string; title: string }>()
  const input = useRef<HTMLInputElement>(null)
  useEffect(
    () => () => {
      if (file) URL.revokeObjectURL(file.src)
    },
    [file],
  )
  const video = item.id === "video-player"
  const Player = video ? VideoPlayer : AudioPlayer
  const open = t("Try a local file", "选择本地文件")
  const reset = t("Restore sample", "恢复示例")
  const Example = item.Demo
  return (
    <article>
      <div className="kit-caption">
        <a href={"#" + item.id}>
          {zh ? item.zh : item.title}
          <ArrowUpRight size={15} />
        </a>
        <input
          hidden
          type="file"
          ref={input}
          accept={video ? "video/*" : "audio/*"}
          onChange={(e) => {
            const next = e.target.files?.[0]
            if (next) setFile({ src: URL.createObjectURL(next), title: next.name })
            e.target.value = ""
          }}
        />
        <button
          className="kit-action"
          title={open}
          aria-label={open}
          onClick={() => input.current?.click()}
        >
          <FolderOpen />
        </button>
        {file && (
          <button
            className="kit-action"
            title={reset}
            aria-label={reset}
            onClick={() => setFile(undefined)}
          >
            <RotateCcw />
          </button>
        )}
        <button
          className="kit-action"
          title={t("Example code", "示例代码")}
          aria-label={t("View code for ", "查看代码 ") + item.title}
          onClick={() => show({ ...item, source: item.source.replace("zh = false", "zh = " + zh) })}
        >
          <CodeXml />
        </button>
      </div>
      {file ? <Player {...file} lang={zh ? "zh-CN" : "en"} /> : <Example zh={zh} />}
    </article>
  )
}

function Sample({
  item,
  scene,
  clear,
  zh,
}: {
  item: Entry
  scene?: Scene
  clear?: boolean
  zh?: boolean
}) {
  return (
    <div
      className="kit-scene"
      data-demo={item.id}
      style={clear ? undefined : { backgroundImage: "url(" + scenes[scene ?? item.scene] + ")" }}
    >
      <item.Demo zh={players.includes(item) ? zh : undefined} />
    </div>
  )
}

function sampleCode(item: Entry, frosted: boolean, controls?: typeof defaultMaterial) {
  if (!frosted && !controls) return item.source
  const props =
    (frosted ? ' finish="frosted"' : "") +
    (controls
      ? ` blur={${controls.blur}} tint={${controls.tint / 100}} refraction={${controls.refraction / 100}}`
      : "")
  return (
    item.source.replace(
      /import \{ (.*?) \} from "@liquiduikit\/react"/,
      'import { GlassProvider, $1 } from "@liquiduikit/react"',
    ) +
    `\n\nexport function Preview() {
  return (
    <GlassProvider${props}>
      <${item.name}Demo />
    </GlassProvider>
  )
}`
  )
}
function Playground({
  start,
  scene,
  t,
  frosted,
}: {
  start: Entry
  scene?: Scene
  t: T
  frosted: boolean
}) {
  const initial = frosted ? { blur: 18, tint: 6, refraction: 45 } : defaultMaterial
  const [item, choose] = useState(start)
  const [material, set] = useState(initial)
  const { blur, tint, refraction } = material
  const sample = sampleCode(item, frosted, material)
  return (
    <>
      <div className="kit-bench">
        <GlassProvider blur={blur} tint={tint / 100} refraction={refraction / 100}>
          <Sample item={item} scene={scene} />
        </GlassProvider>
        <Glass className="kit-controls kit-pane" blur={20}>
          <div className="kit-row">
            <Select
              aria-label={t("Component", "组件")}
              value={item.id}
              onChange={(e) => choose(catalog.find((x) => x.id === e.target.value)!)}
            >
              {catalog.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.title}
                </option>
              ))}
            </Select>
            <button
              className="kit-action"
              aria-label={t("Reset", "重置")}
              onClick={() => set(initial)}
            >
              <RotateCcw />
            </button>
          </div>
          {(["blur", "tint", "refraction"] as const).map((key, i) => (
            <label key={key}>
              <span className="kit-row">
                {t(["Blur", "Tint", "Refraction"][i], ["模糊", "着色", "折射"][i])}
                <span>
                  {material[key]}
                  {i ? "%" : " px"}
                </span>
              </span>
              <Slider
                min={0}
                max={[30, 80, 200][i]}
                value={material[key]}
                onValueChange={(n) => set({ ...material, [key]: n })}
              />
            </label>
          ))}
        </Glass>
      </div>
      <h2>{t("Usage", "用法")}</h2>
      <Code t={t}>{sample}</Code>
    </>
  )
}

function Guide({ id, t, archive }: { id: string; t: T; archive: string }) {
  const [framework, choose] = useState(0)
  const [name, file, adapter, en, zh] = templates[framework]
  const css = 'import "@liquiduikit/react/styles.css"'
  if (id === "installation")
    return (
      <div className="kit-prose">
        <p>
          {t(
            "Start with a React 18.2 or 19 project. Download the package into the project root, then install the local archive.",
            "准备 React 18.2 或 19 项目。将压缩包下载到项目根目录，直接安装本地包。",
          )}
        </p>
        <a href={archive} className="kit-link" download={pkg}>
          <Download size={16} />
          {pkg}
        </a>
        <Code t={t}>{"pnpm add ./" + pkg}</Code>
        <a className="kit-link" href="#skill">
          <Sparkles size={16} />
          {t("Set up with AI Skill", "使用 AI 技能接入")}
        </a>
        <h2>{t("Template", "项目模板")}</h2>
        <div className="kit-templates">
          {templates.map(([label], i) => {
            const Mark = marks[i]
            return (
              <button
                className="kit-action"
                key={label}
                aria-pressed={framework === i}
                onClick={() => choose(i)}
              >
                <Mark aria-hidden />
                {label}
              </button>
            )
          })}
        </div>
        <h2>
          {name} · {adapter}
        </h2>
        <p>{t(en, zh)}</p>
        <h3>{file}</h3>
        <Code t={t}>
          {framework === 2
            ? 'import glass from "@liquiduikit/react/styles.css?url"\n\n// Merge into createRootRoute({ ... })\nhead: () => ({ links: [{ rel: "stylesheet", href: glass }] })'
            : framework === 5
              ? "---\n" +
                css +
                '\nimport { Example } from "../components/Example"\n---\n<Example client:load />'
              : css}
        </Code>
        <h3>Example.tsx</h3>
        <Code t={t}>
          {
            '"use client"\n\nimport { Switch } from "@liquiduikit/react"\n\nexport function Example() {\n  return <Switch aria-label="Wi-Fi" defaultChecked />\n}'
          }
        </Code>
        <p>
          {t(
            "The gallery uses lucide-react for optional icons. Run pnpm add lucide-react to use those examples unchanged.",
            "展示站示例使用可选图标库 lucide-react。含图标的示例请先运行 pnpm add lucide-react。",
          )}
        </p>
      </div>
    )
  if (id === "theming")
    return (
      <div className="kit-prose">
        <p>
          {t(
            "Set the material for an entire subtree or override one Glass surface. Blur uses CSS pixels, tint runs from 0 to 1, and refraction from 0 to 2.",
            "可以给一组组件统一设置材质，也可以单独配置 Glass。模糊以 CSS 像素为单位，着色为 0 到 1，折射为 0 到 2。",
          )}
        </p>
        <Code t={t}>
          {
            'import { Button, GlassProvider } from "@liquiduikit/react"\n\n<GlassProvider blur={4} tint={0.15} refraction={1.2}>\n  <Button variant="primary">Save</Button>\n</GlassProvider>'
          }
        </Code>
        <h2>{t("Frosted glass", "轻磨砂玻璃")}</h2>
        <p>
          {t(
            "Use the frosted finish on a group or a single button. Set finish to clear to restore the transparent lens locally.",
            "用 GlassProvider 统一设置磨砂质感，也可以单独给 Button 或 Glass 设置 finish。局部设为 clear 可切回通透玻璃。",
          )}
        </p>
        <Code t={t}>
          {
            'import { Button, GlassProvider } from "@liquiduikit/react"\n\n<GlassProvider finish="frosted">\n  <Button>Download</Button>\n  <Button finish="clear">Preview</Button>\n</GlassProvider>'
          }
        </Code>
        <h2>CSS</h2>
        <Code t={t}>
          {
            ".my-app {\n  --lg-accent: #176fff;\n  --lg-switch: #27d970;\n  --lg-blur: 6px;\n  --lg-tint: .15;\n  --lg-focus: #49adff;\n}"
          }
        </Code>
        <p>
          {t(
            "Chromium uses an SVG displacement map at the rim. Other engines use blur, saturation and specular gradients. Set refraction to 0 for CSS only. Reduced motion and transparency settings are respected.",
            "Chromium 使用 SVG 位移图折射边缘，其他浏览器使用模糊、饱和度和渐变高光。设 refraction 为 0 可关闭折射。支持系统的减少动态效果和减少透明度设置。",
          )}
        </p>
        <a className="kit-link" href="#playground">
          {t("Try the playground", "打开调试台")}
          <ArrowUpRight size={16} />
        </a>
      </div>
    )
  return (
    <div className="kit-prose">
      <p>
        {t(
          "Liquid UI is a set of React controls with a shared optical surface. Start with a button or make a lens around your own content. The library ships TypeScript declarations and one stylesheet. React and React DOM are the only peer dependencies.",
          "Liquid UI 是采用统一玻璃材质的 React 组件库。你可以直接使用控件，也可以用 Glass 包裹自己的内容。库自带 TypeScript 声明和一个样式文件，只依赖 React 和 React DOM。",
        )}
      </p>
      <Sample item={catalog[0]} />
      <h2>{t("Get started", "开始")}</h2>
      <a className="kit-link" href="#installation">
        {t("Choose your framework", "选择框架")}
        <ChevronRight size={16} />
      </a>
      <p>
        {t(
          "Use a detailed background for visible refraction. Choose a foreground color that stays readable over every part of it. For dense text, raise the blur and tint or use a solid surface.",
          "细节丰富的背景能更清楚地呈现折射效果。请为前景选择足够对比度的颜色。密集文本建议提高模糊与着色强度，或使用不透明背景。",
        )}
      </p>
    </div>
  )
}

type ShowcaseProps = {
  initialChinese?: boolean
  home?: string
  initialFrosted?: boolean
  archive?: string
  alpine?: string
}
export function Showcase(props: ShowcaseProps) {
  const [frosted, setFrosted] = useState(!!props.initialFrosted)
  useEffect(() => {
    if (props.initialFrosted) return
    const preset = new URLSearchParams(location.search).get("finish")
    if (preset === "frosted" || preset === "clear") setFrosted(preset === "frosted")
    else
      try {
        setFrosted(localStorage.getItem("kit-finish") === "frosted")
      } catch {}
  }, [props.initialFrosted])
  function switchFinish() {
    setFrosted(!frosted)
    if (props.initialFrosted) return
    const finish = frosted ? "clear" : "frosted"
    try {
      localStorage.setItem("kit-finish", finish)
    } catch {}
    const url = new URL(location.href)
    if (url.searchParams.has("finish")) {
      url.searchParams.set("finish", finish)
      history.replaceState(history.state, "", url)
    }
  }
  return <KitGallery {...props} frosted={frosted} switchFinish={switchFinish} />
}

type GalleryProps = ShowcaseProps & { frosted: boolean; switchFinish: () => void }

// Routed galleries take their finish from the URL, independent of saved preferences.
export function KitGallery(props: GalleryProps) {
  return (
    <GlassProvider finish={props.frosted ? "frosted" : "clear"}>
      <ShowcaseContent {...props} />
    </GlassProvider>
  )
}

function ShowcaseContent({
  initialChinese = false,
  initialFrosted,
  home,
  archive = "/" + pkg,
  alpine = "/alpine.webp",
  frosted,
  switchFinish,
}: GalleryProps) {
  const [page, navigate] = useState("components")
  const [zh, setZh] = useState(initialChinese)
  const [dark, setDark] = useState(false)
  const [list, toggle] = useState(false)
  const [mobile, menu] = useState(false)
  const [finder, find] = useState(false)
  const [query, search] = useState("")
  const [index, select] = useState(0)
  const [code, show] = useState<Entry>()
  const [background, setBackground] = useState<Background>()
  const scene = background === "mixed" ? undefined : background
  const [scrolled, setScrolled] = useState(false)
  function setScene(next?: Background) {
    setBackground(next)
    try {
      if (next) localStorage.setItem("kit-scene", next)
      else localStorage.removeItem("kit-scene")
    } catch {}
  }
  const t: T = (en, cn) => (zh ? cn : en)
  const item = catalog.find((x) => x.id === page)
  const skill = page === "skill" || page.startsWith("skill/")
  const guide = guides.find((x) => x.id === (skill ? "skill" : page))
  const playground = page.startsWith("playground")
  const chartPage = page === "charts"
  const chartItem = item && charts.includes(item)
  const mediaPage = page === "media"
  const mediaItem = item && players.includes(item)
  const gallery = !item && !guide && !playground && !chartPage && !mediaPage
  const title =
    item?.title ??
    (guide
      ? t(guide.en, guide.zh)
      : playground
        ? t("Playground", "调试台")
        : chartPage
          ? t("Charts", "图表")
          : mediaPage
            ? t("Media", "音视频")
            : t("Components", "组件"))
  const term = query.toLowerCase().trim()
  const matches = catalog
    .filter((x) => (x.name + x.zh + x.title + x.id).toLowerCase().includes(term))
    .map(({ id, title, Icon }) => ({ id, title, Icon }))
  if (term.length >= 2 && "ai skill 技能 codex cursor claude code".includes(term))
    matches.unshift({ id: "skill", title: t("AI Skill", "AI 技能"), Icon: Sparkles })
  if (["chart", "charts", "统计", "统计图", "图表"].includes(term))
    matches.unshift({ id: "charts", title: t("Charts", "图表"), Icon: ChartSpline })
  if (["media", "players", "音视频", "媒体", "播放器"].includes(term))
    matches.unshift({ id: "media", title: t("Media", "音视频"), Icon: CirclePlay })
  const toggleSearch = (open: boolean) => {
    find(open)
    select(0)
    search("")
  }
  useEffect(() => {
    const visit = () => {
      navigate(location.hash.slice(1) || "components")
      menu(false)
      window.scrollTo(0, 0)
    }
    visit()
    try {
      if (!initialFrosted) {
        const backdrop = localStorage.getItem("kit-scene") as Background | null
        if (backdrop && (backdrop === "mixed" || sceneNames.includes(backdrop)))
          setBackground(backdrop)
        setDark(localStorage.getItem("kit-theme") === "dark")
      }
      const lang = localStorage.getItem("kit-lang")
      if (lang) setZh(lang === "zh")
    } catch {}
    function shortcut(e: KeyboardEvent) {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "k" &&
        !document.querySelector("dialog[open]")
      ) {
        e.preventDefault()
        toggleSearch(true)
      }
      if (e.key === "Escape") menu(false)
    }
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("hashchange", visit)
    window.addEventListener("keydown", shortcut)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("hashchange", visit)
      window.removeEventListener("keydown", shortcut)
    }
  }, [])
  useEffect(() => {
    document.title = frosted
      ? title + (zh ? " · 轻磨砂" : " · Frosted") + " · Liquid UI"
      : title + " · Liquid UI"
    const active = document.querySelector<HTMLElement>(".kit-sidebar [aria-current]")
    if (active) active.scrollIntoView({ block: "nearest" })
  }, [title, frosted, zh])
  const navLinks = (
    <>
      <a
        href="#components"
        aria-current={gallery || (item && !chartItem && !mediaItem) ? "page" : undefined}
      >
        {t("Components", "组件")}
      </a>
      <a href="#charts" aria-current={chartPage || chartItem ? "page" : undefined}>
        {t("Charts", "图表")}
      </a>
      <a href="#media" aria-current={mediaPage || mediaItem ? "page" : undefined}>
        {t("Media", "音视频")}
      </a>
      <a href="#playground" aria-current={playground ? "page" : undefined}>
        {t("Playground", "调试台")}
      </a>
      <a href="#introduction" aria-current={guide && !skill ? "page" : undefined}>
        {t("Docs", "文档")}
      </a>
      <a className="kit-nav-skill" href="#skill" aria-current={skill ? "page" : undefined}>
        <Sparkles size={15} aria-hidden /> Skill
      </a>
    </>
  )
  const description = frosted
    ? t("Interactive frosted glass components for React.", "可交互的 React 轻磨砂玻璃组件。")
    : t("Interactive liquid glass components for React.", "可交互的 React 液态玻璃组件。")
  return (
    <div
      className="kit"
      data-finish={frosted ? "frosted" : "clear"}
      data-dark={dark}
      lang={zh ? "zh-CN" : "en"}
      onPlayCapture={(e) => {
        e.currentTarget
          .querySelectorAll<HTMLMediaElement>(".lg-media video,.lg-media audio")
          .forEach((node) => {
            if (node !== e.target && !node.paused) node.pause()
          })
      }}
    >
      <div
        className="kit-wallpaper"
        data-alpine={!scene}
        aria-hidden
        style={
          frosted && !scene
            ? undefined
            : { backgroundImage: "url(" + (scene ? scenes[scene] : alpine) + ")" }
        }
      />
      <header className="kit-top" data-scrolled={scrolled}>
        <button
          className="kit-action kit-mobile"
          aria-label="Menu"
          aria-expanded={mobile}
          onClick={() => menu(!mobile)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <a className="kit-brand" href="#components">
          <img alt="" src={drop} />
          Liquid UI Kit
        </a>
        <nav className="kit-pane" aria-label={t("Main", "主导航")}>
          <Lens blur={18} />
          {navLinks}
        </nav>
        <div className="kit-tools">
          <button
            className="kit-action kit-search kit-pane"
            onClick={() => toggleSearch(true)}
            aria-label={t("Search components", "搜索组件")}
          >
            <Lens blur={16} />
            <Search />
            <span>{t("Search components", "搜索组件…")}</span>
            <kbd>
              <Command />K
            </kbd>
          </button>
          <a
            href={repo}
            className="kit-action kit-repo"
            title="GitHub"
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer"
          >
            <Github />
          </a>
          <i />
          <button
            className="kit-action"
            aria-label={zh ? "English" : "简体中文"}
            title={zh ? "English" : "简体中文"}
            onClick={() => {
              setZh(!zh)
              try {
                localStorage.setItem("kit-lang", zh ? "en" : "zh")
              } catch {}
            }}
          >
            <Languages />
          </button>
          <button
            className="kit-action"
            aria-label={t("Toggle theme", "切换主题")}
            onClick={() => {
              setDark(!dark)
              try {
                localStorage.setItem("kit-theme", dark ? "light" : "dark")
              } catch {}
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>
      </header>
      {mobile && (
        <button className="kit-scrim" aria-label="Close menu" onClick={() => menu(false)} />
      )}
      <aside
        className="kit-sidebar kit-pane"
        data-open={mobile}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) menu(false)
        }}
      >
        <Lens blur={20} refraction={0.85} />
        <div className="kit-side-body">
          <nav className="kit-mobile">{navLinks}</nav>
          <h2>{t("Getting Started", "快速开始")}</h2>
          {guides.map(({ id, en, zh: cn, Icon }) => (
            <a href={"#" + id} key={id} aria-current={guide?.id === id ? "page" : undefined}>
              <Icon />
              {t(en, cn)}
            </a>
          ))}
          <h2>{t("Components", "组件")}</h2>
          <a href="#components" aria-current={gallery ? "page" : undefined}>
            <LayoutGrid />
            {t("All Components", "全部组件")}
            <span>{catalog.length}</span>
          </a>
          <a
            className="kit-side-charts"
            href="#charts"
            aria-current={chartPage ? "page" : undefined}
          >
            <ChartSpline />
            {t("All charts", "全部图表")}
            <span>{charts.length}</span>
          </a>
          <a href="#media" aria-current={mediaPage ? "page" : undefined}>
            <CirclePlay />
            {t("Media players", "音视频播放")}
            <span>{players.length}</span>
          </a>
          {catalog.map((x) => (
            <a href={"#" + x.id} key={x.id} aria-current={page === x.id ? "page" : undefined}>
              <x.Icon />
              {x.title}
            </a>
          ))}
        </div>
        {home && (
          <a className="kit-home" href={home}>
            <ArrowLeft />
            {t("Back to registry", "返回旧版组件库")}
          </a>
        )}
      </aside>
      <main className="kit-main">
        <div
          className="kit-inner"
          data-page={gallery ? "gallery" : playground ? "playground" : "reading"}
        >
          {item && (
            <a
              className="kit-back"
              href={chartItem ? "#charts" : mediaItem ? "#media" : "#components"}
            >
              <ArrowLeft size={15} />
              {chartItem
                ? t("All charts", "全部图表")
                : mediaItem
                  ? t("Media players", "音视频播放")
                  : t("All components", "全部组件")}
            </a>
          )}
          <div className="kit-heading">
            <div>
              <div className="kit-title">
                <h1>{title}</h1>
                {gallery && <span>{catalog.length}</span>}
                {chartPage && <span>{charts.length}</span>}
                {mediaPage && <span>{players.length}</span>}
              </div>
              {gallery && <p>{description}</p>}
              {mediaPage && (
                <p>
                  {t(
                    "Play the Frosted short and score, or open a local file without uploading it.",
                    "播放 Frosted 短片与原声，或点文件夹试播自己的文件。文件仅在本机打开。",
                  )}
                </p>
              )}
              {chartPage && (
                <p>
                  {t(
                    "Explore the data with touch, a pointer or the arrow keys.",
                    "轻触、移动指针或使用方向键查看数据，点击图例切换系列。",
                  )}
                </p>
              )}
              {skill && (
                <p>
                  {t(
                    `Give your coding agent the React package and working examples for all ${catalog.length} components.`,
                    `让编程助手直接使用 React 安装包和 ${catalog.length} 个组件的真实代码示例。`,
                  )}
                </p>
              )}
              {playground && (
                <p>
                  {t(
                    "Tune the material and copy your React code.",
                    "调整玻璃材质并复制 React 代码。",
                  )}
                </p>
              )}
            </div>
            <div className="kit-view">
              <button
                className="kit-action kit-finish kit-pane"
                aria-pressed={frosted}
                onClick={switchFinish}
                title={
                  frosted
                    ? t("Switch to clear glass", "切换到通透玻璃")
                    : t("Frosted glass", "轻磨砂玻璃")
                }
              >
                <Lens blur={16} />
                <Layers />
                {t("Frosted", "轻磨砂")}
              </button>
              {!guide && (
                <>
                  <ScenePicker
                    value={gallery ? background : scene}
                    set={setScene}
                    gallery={gallery}
                    t={t}
                  />
                  {gallery && (
                    <div className="kit-layout kit-pane">
                      <Lens blur={16} />
                      {[LayoutGrid, List].map((Icon, i) => (
                        <button
                          className="kit-action"
                          key={i}
                          aria-pressed={list === !!i}
                          aria-label={i ? t("List view", "列表视图") : t("Grid view", "网格视图")}
                          onClick={() => toggle(!!i)}
                        >
                          <Icon />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
          {mediaPage && (
            <div className="kit-media">
              {players.map((x) => (
                <MediaDemo key={x.id} item={x} t={t} zh={zh} show={show} />
              ))}
            </div>
          )}
          {chartPage && (
            <div className="kit-analytics">
              {chartExamples.map(({ item: x, index }) => {
                const Demo = x.Demo
                const preview = () => <Demo index={index} zh={zh} />
                return (
                  <article key={x.id + index} data-chart={x.id}>
                    {preview()}
                    <div className="kit-chart-links">
                      <a href={"#" + x.id}>{zh ? x.zh : x.title}</a>
                      <button
                        className="kit-action"
                        onClick={() =>
                          show({
                            ...x,
                            Demo: preview,
                            source: x.source
                              .replace("index = 0", "index = " + index)
                              .replace("zh = false", "zh = " + zh),
                          })
                        }
                        aria-label={t("View code for ", "查看代码 ") + x.title}
                        title={t("View code", "查看代码")}
                      >
                        <CodeXml />
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
          {gallery && frosted && !list && !home && (
            <div className="kit-frost-sample">
              <Button
                size="lg"
                onClick={() => {
                  const a = document.createElement("a")
                  a.download = pkg
                  a.href = archive
                  a.click()
                }}
              >
                Download UI Kit
              </Button>
            </div>
          )}
          {gallery && (
            <div className="kit-grid" data-list={list} data-mixed={background === "mixed"}>
              {catalog.map((x) => (
                <article key={x.id} className="kit-tile kit-pane">
                  <Lens blur={6} refraction={0.85} />
                  <div className="kit-caption">
                    <a href={"#" + x.id}>{x.title}</a>
                    <button
                      className="kit-action"
                      aria-label={t("View code for ", "查看代码 ") + x.title}
                      title={t("View code", "查看代码")}
                      onClick={() => show(x)}
                    >
                      <CodeXml />
                    </button>
                  </div>
                  <Sample item={x} zh={zh} clear={background !== "mixed"} />
                </article>
              ))}
            </div>
          )}
          {skill && <SkillGuide key={page} t={t} frosted={frosted} start={page.split("/")[1]} />}
          {guide && !skill && (
            <div className="kit-reading kit-pane">
              <Lens blur={22} refraction={0.6} highlight={false} />
              <Guide id={page} t={t} archive={archive} />
            </div>
          )}
          {playground && (
            <Playground
              key={page + frosted}
              frosted={frosted}
              start={catalog.find((x) => x.id === page.slice(11)) ?? catalog[0]}
              scene={scene}
              t={t}
            />
          )}
          {item && (
            <div className="kit-detail kit-reading kit-pane">
              <Lens blur={22} refraction={0.6} highlight={false} />
              <p>{t(item.description, item.zh + " · " + chinese[item.name])}</p>
              <Sample item={item} zh={zh} scene={scene} />
              <div className="kit-row">
                <h2>{t("Usage", "用法")}</h2>
                <a className="kit-link" href={"#playground/" + item.id}>
                  {t("Open in Playground", "调试材质")}
                  <ArrowUpRight size={16} />
                </a>
              </div>
              <Code t={t}>{sampleCode(item, frosted)}</Code>
              <a className="kit-link" href={"#skill/" + item.id}>
                <Sparkles size={16} />
                {t("Use " + item.title + " with AI Skill", "用 AI 技能接入 " + item.title)}
              </a>
              {mediaItem && (
                <p className="kit-chart-hint">
                  {t(
                    "Replace the /media/ paths with your assets. The ref points to the native media element. className and style apply to the player frame. ",
                    "请将 /media/ 路径替换为你的资源地址。ref 指向原生媒体元素，className 和 style 作用于播放器外框。",
                  )}
                  {item.id === "audio-player"
                    ? t(
                        "Use evenly spaced amplitudes from 0 to 1 for waveform, or omit it to show a standard seek bar.",
                        "waveform 接收等间隔采样的 0 到 1 之间的振幅。省略后显示普通进度条。",
                      )
                    : t(
                        "Use a WebVTT track for captions. Fullscreen requires browser support.",
                        "添加 WebVTT 字幕轨后即可切换字幕。全屏功能取决于浏览器支持。",
                      )}
                </p>
              )}
              {chartItem && (
                <p className="kit-chart-hint">
                  {item.id === "metric-card" ? (
                    t(
                      "Pass a percentage as change and a number array as data for the sparkline.",
                      "change 是变化百分比，data 为迷你趋势线的数值数组。",
                    )
                  ) : (
                    <>
                      {t(
                        "Hover or tap the plot, or focus it and use ← →, Home and End. Escape closes the readout. ",
                        "在绘图区悬停、点按或聚焦后按方向键，Home 和 End 可跳至首尾，Esc 关闭提示。",
                      )}
                      {"series" in item.props
                        ? t(
                            "Match each series of values to labels by index. Select a legend item to hide or restore that series.",
                            "每个系列的 values 与 labels 按索引对应。点击图例可隐藏或恢复系列。",
                          )
                        : t(
                            "Pass non-negative values. Each item accepts a custom color.",
                            "请传入非负数值，每一项都可通过 color 单独设色。",
                          )}
                    </>
                  )}
                </p>
              )}
              <h2>{t("Key properties", "常用属性")}</h2>
              <table className="kit-api">
                <thead>
                  <tr>
                    <th>{t("Property", "属性")}</th>
                    <th>{t("Type", "类型")}</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(item.props).map(([key, type]) => (
                    <tr key={key}>
                      <td>
                        <code>{key}</code>
                      </td>
                      <td>
                        <code>{type}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <a href="#installation" className="kit-link">
                {t("Installation guide", "安装指南")}
                <ChevronRight size={16} />
              </a>
            </div>
          )}
        </div>
      </main>
      {code && (
        <Modal title={code.title} close={() => show(undefined)}>
          <Sample item={code} zh={zh} scene={scene} />
          <Code t={t}>{sampleCode(code, frosted)}</Code>
          <div className="kit-skill-links">
            <a className="kit-link" href={"#skill/" + code.id} onClick={() => show(undefined)}>
              <Sparkles size={16} /> {t("Use with AI Skill", "用 AI 技能接入")}
            </a>
            <a className="kit-link" href={"#" + code.id} onClick={() => show(undefined)}>
              {t("View documentation", "查看文档")}
              <ChevronRight size={16} />
            </a>
          </div>
        </Modal>
      )}
      {finder && (
        <Modal title={t("Search components", "搜索组件")} close={() => toggleSearch(false)}>
          <SearchInput
            className="kit-query"
            aria-label={t("Search", "搜索")}
            role="combobox"
            aria-expanded
            aria-controls="kit-results"
            aria-activedescendant={matches.length ? "kit-option-" + index : undefined}
            placeholder={t("Type a component name…", "输入组件名称…")}
            value={query}
            onChange={(e) => {
              search(e.target.value)
              select(0)
            }}
            onKeyDown={(e) => {
              if (!matches.length || e.nativeEvent.isComposing) return
              if (e.key === "Enter") {
                location.hash = matches[index].id
                toggleSearch(false)
              }
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault()
                const next =
                  (index + (e.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length
                select(next)
                document.getElementById("kit-option-" + next)?.scrollIntoView({ block: "nearest" })
              }
            }}
          />
          <div className="kit-results liquid-scrollable" role="listbox" id="kit-results">
            {matches.map((x, i) => (
              <a
                key={x.id}
                href={"#" + x.id}
                id={"kit-option-" + i}
                role="option"
                aria-selected={index === i}
                onClick={() => toggleSearch(false)}
                onPointerMove={() => select(i)}
              >
                <x.Icon />
                {x.title}
              </a>
            ))}
          </div>
          {!matches.length && <p>{t("No components found.", "没有找到匹配的组件。")}</p>}
        </Modal>
      )}
    </div>
  )
}
