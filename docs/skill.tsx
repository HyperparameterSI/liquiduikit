import { useState } from "react"
import { ArrowUpRight, Download, FolderOpen, Terminal, Sparkles } from "lucide-react"
import { Lens, Select } from "../src/index.js"
import { catalog, scenes, type Entry } from "./catalog"
import { Code, type T } from "./code"
import "./skill.css"

const bundle = "liquid-ui-kit-skill.zip"
const clients = [
  { name: "Codex", folder: ".agents/skills", call: "$liquid-ui-kit" },
  { name: "Claude Code", folder: ".claude/skills", call: "/liquid-ui-kit" },
  { name: "Cursor", folder: ".cursor/skills", call: "/liquid-ui-kit" },
]

function install(folder: string, windows: boolean) {
  const url = new URL("/" + bundle, location.origin).href
  if (windows)
    return `Invoke-WebRequest "${url}" -OutFile ${bundle} -ErrorAction Stop
Expand-Archive ${bundle} -DestinationPath ${folder}`
  return `curl -fLO "${url}" &&
mkdir -p ${folder} &&
unzip -n ${bundle} -d ${folder}`
}

const tasks: Partial<Record<Entry["name"], [string, string]>> = {
  VideoPlayer: [
    "Play a local video inline with a poster, English captions and glass playback controls. Use my media URLs.",
    "用我提供的视频地址、封面和英文字幕做一个行内播放器，使用玻璃控制栏。",
  ],
  AudioPlayer: [
    "Play an audio track with cover art, an artist, a seek bar and repeat. Use my waveform data if available.",
    "用我提供的音频、封面和作者信息做一张播放卡片，支持定位与循环。如果有波形数据就用波形进度条。",
  ],
  MetricCard: [
    "Show weekly visitors with a percentage change and a sparkline.",
    "展示本周访客数、环比变化和迷你趋势线。",
  ],
  AreaChart: [
    "Compare mobile and desktop visitors over time with a toggleable legend.",
    "用面积图对比移动端和桌面端的访问趋势，支持点图例筛选。",
  ],
  BarChart: [
    "Compare monthly new and returning users in grouped bars.",
    "按月对比新增和回访用户，使用分组柱状图。",
  ],
  LineChart: [
    "Plot the last seven days of signups and purchases.",
    "用两条折线展示最近七天的注册和购买趋势。",
  ],
  PieChart: [
    "Show the traffic mix by device as a donut with a total.",
    "用环形图显示各设备的访问占比，在中心显示总量。",
  ],
  RadarChart: [
    "Compare two products on five dimensions with a common maximum of 100.",
    "用雷达图对比两款产品的五项评分，统一满分为 100。",
  ],
  RadialChart: [
    "Use concentric rings for three daily activity goals.",
    "用三层径向进度环展示每日活动目标。",
  ],
  Select: [
    "Add a city picker with Paris, Kyoto and Seattle. Show the selected city and submit it with the form.",
    "做一个城市下拉框，提供巴黎、京都和西雅图。同步显示所选城市，提交表单时带上它的值。",
  ],
  Switch: [
    "Add a notification setting that mutes the volume slider when turned off. Keep the last volume.",
    "做一个通知开关。关闭后禁用音量滑杆，重新开启时恢复上次音量。",
  ],
  DatePicker: [
    "Add an accessible booking form. Make the arrival date the earliest available departure date.",
    "做一组中文入住和离店日期选择器，离店日期不能早于入住日期。",
  ],
  ColorPicker: [
    "Let people pick a theme color. Preview it on a button and show the current HEX value.",
    "做一个主题色选择器，实时预览按钮颜色并显示当前 HEX 值。",
  ],
  Slider: [
    "Build a volume slider with a live percentage and a reset button that restores 60%.",
    "做一个音量滑杆，实时显示百分比，点重置恢复到 60%。",
  ],
  Button: [
    "Add a save button with a loading state. Prevent duplicate submissions and show the result.",
    "做一个保存按钮，提交期间显示加载状态，防止重复提交并展示结果。",
  ],
  Combobox: [
    "Build an editable city search with suggestions, keyboard selection and custom entries.",
    "做一个可输入的城市搜索框，支持候选项、键盘选择和自定义输入。",
  ],
}

function prompt(item: Entry, call: string, frosted: boolean, t: T) {
  const finish = frosted ? "frosted" : "clear"
  const task = tasks[item.name]
  const request = task
    ? t(...task)
    : t(
        `Adapt the ${item.name}Demo example to this page. Preserve the existing data and behavior.`,
        `参照 ${item.name}Demo，在当前页面接入${item.zh}，保留现有数据和业务逻辑。`,
      )
  return (
    `${call} ` +
    t(
      `Use ${item.name} from @liquiduikit/react with GlassProvider finish="${finish}". ${request} Set up the package and styles if needed. Check mobile layout and keyboard access.`,
      `用 @liquiduikit/react 的 ${item.name} 和 GlassProvider finish="${finish}"。${request}如有需要，接入组件包和样式。检查手机布局和键盘操作。`,
    )
  )
}

export function SkillGuide({ t, start, frosted }: { t: T; start?: string; frosted: boolean }) {
  const [client, setClient] = useState(clients[0])
  const [windows, setWindows] = useState(() => /Windows/.test(navigator.userAgent))
  const [item, setItem] = useState(
    () => catalog.find((x) => x.id === start) ?? catalog.find((x) => x.id === "select")!,
  )
  const command = install(client.folder, windows)
  const example = prompt(item, client.call, frosted, t)
  return (
    <div className="kit-skill">
      <section className="kit-reading kit-pane">
        <Lens blur={22} refraction={0.6} highlight={false} />
        <h2>
          <Terminal />
          {t("Install the skill", "安装技能")}
        </h2>
        <div
          className="kit-layout kit-pane"
          role="group"
          aria-label={t("Coding agent", "编程助手")}
        >
          <Lens blur={14} />
          {clients.map((c) => (
            <button
              key={c.name}
              className="kit-action"
              aria-pressed={client === c}
              onClick={() => setClient(c)}
            >
              {c.name}
            </button>
          ))}
        </div>
        <p>
          {t(
            "Run this in your React project root. Open a new session in " +
              client.name +
              " after installation.",
            "在 React 项目根目录运行命令。安装后，在 " + client.name + " 中新开一个会话。",
          )}
        </p>
        <div className="kit-platform" role="group" aria-label={t("Operating system", "操作系统")}>
          {["macOS / Linux", "Windows"].map((name, i) => (
            <button
              key={name}
              className="kit-action"
              aria-pressed={windows === !!i}
              onClick={() => setWindows(!!i)}
            >
              {name}
            </button>
          ))}
        </div>
        <Code
          key={command}
          title={windows ? "PowerShell" : "Terminal"}
          copyLabel={t("Copy command", "复制命令")}
          t={t}
        >
          {command}
        </Code>
        <div className="kit-skill-manual">
          <h3>
            <FolderOpen />
            {t("Install manually", "手动安装")}
          </h3>
          <p>
            {t(
              "Or extract the ZIP and place the entire liquid-ui-kit folder here.",
              "也可以下载 ZIP，解压后将整个 liquid-ui-kit 文件夹放进以下目录。",
            )}
          </p>
          <code>{client.folder}/</code>
          <a className="kit-link" download={bundle} href={"/" + bundle}>
            <Download size={16} />
            {t("Download Skill ZIP", "下载 Skill 压缩包")}
          </a>
        </div>
      </section>
      <section className="kit-reading kit-pane">
        <Lens blur={22} refraction={0.6} highlight={false} />
        <h2>
          <Sparkles />
          {t("Try a component", "试用组件")}
        </h2>
        <div className="kit-skill-choice">
          <Select
            aria-label={t("Component", "组件")}
            value={item.id}
            onValueChange={(id) => setItem(catalog.find((entry) => entry.id === id)!)}
          >
            {catalog.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {entry.title}
              </option>
            ))}
          </Select>
          <a className="kit-link" href={"#" + item.id}>
            {t("View API", "查看 API")}
            <ArrowUpRight size={16} />
          </a>
        </div>
        <div
          className="kit-scene"
          data-demo={item.id}
          style={{ backgroundImage: "url(" + scenes[item.scene] + ")" }}
        >
          <item.Demo />
        </div>
        <p>
          {t(
            `Paste this prompt into ${client.name}. Change the component or finish to update it.`,
            `将提示词粘贴到 ${client.name}。切换组件或玻璃材质，提示词会同步更新。`,
          )}
        </p>
        <Code key={example} title={client.name} copyLabel={t("Copy prompt", "复制提示词")} t={t}>
          {example}
        </Code>
      </section>
    </div>
  )
}
