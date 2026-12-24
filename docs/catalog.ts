import api from "./api.json"
import * as demos from "./demos"
import code from "./demos.tsx?raw"
import * as icons from "lucide-react"
import alps from "./art/alps.webp"
import clouds from "./art/clouds.webp"
import tide from "./art/tide.webp"
import hills from "./art/hills.webp"
import dusk from "./art/dusk.webp"
import dunes from "./art/dunes.webp"
import stars from "./art/stars.webp"
import bloom from "./art/bloom.webp"
import mist from "./art/mist.webp"

export const scenes = { alps, clouds, tide, hills, dusk, dunes, stars, bloom, mist }
export type Scene = keyof typeof scenes
export const sceneNames = Object.keys(scenes) as Scene[]
type DemoName = keyof typeof demos extends `${infer T}Demo` ? T : never
const entries: [DemoName, icons.LucideIcon, string, string, string][] = [
  [
    "Button",
    icons.MousePointerClick,
    "按钮",
    "Trigger an action with press feedback, a loading state and four finishes.",
    "size · variant · finish · loading · onClick",
  ],
  [
    "Switch",
    icons.ToggleLeft,
    "开关",
    "Change a binary setting with a native checkbox and a sliding glass thumb.",
    "checked · defaultChecked · onCheckedChange · size",
  ],
  [
    "Slider",
    icons.SlidersHorizontal,
    "滑块",
    "Drag the thumb or use the arrow keys to adjust a numeric value.",
    "value · defaultValue · onValueChange · min · max · step",
  ],
  [
    "SearchInput",
    icons.Search,
    "搜索框",
    "Use the native search field with a magnifying glass or your own leading icon.",
    "placeholder · leading · onValueChange",
  ],
  [
    "Dock",
    icons.LayoutPanelLeft,
    "程序坞",
    "Switch between destinations using icons, arrow keys or touch.",
    "items · value · onValueChange",
  ],
  [
    "SegmentedControl",
    icons.Columns3,
    "分段控制器",
    "Select one of several options with a spring-loaded indicator.",
    "items · defaultValue · value · onValueChange",
  ],
  [
    "IconButton",
    icons.SquareMousePointer,
    "图标按钮",
    "Add an accessible name to a compact circular action.",
    "aria-label · variant · size · onClick",
  ],
  [
    "ButtonGroup",
    icons.Group,
    "按钮组",
    "Keep related actions on a single piece of glass.",
    "aria-label · children",
  ],
  [
    "Checkbox",
    icons.SquareCheck,
    "复选框",
    "Check a form option with a drawn tick and tactile feedback.",
    "checked · defaultChecked · onCheckedChange · size",
  ],
  [
    "RadioGroup",
    icons.CircleDot,
    "单选组",
    "Choose one option in a named form group.",
    "items · name · value · onValueChange",
  ],
  [
    "Toggle",
    icons.SquarePower,
    "切换按钮",
    "Keep a button pressed until the next activation.",
    "pressed · defaultPressed · onPressedChange",
  ],
  [
    "ToggleGroup",
    icons.Group,
    "多选按钮组",
    "Toggle several values independently in a compact row.",
    "items · value · defaultValue · onValueChange",
  ],
  [
    "Rating",
    icons.Star,
    "评分",
    "Choose a score with radio buttons or customize the star.",
    "max · value · icon · onValueChange",
  ],
  [
    "Input",
    icons.TextCursorInput,
    "输入框",
    "Add text, leading icons or trailing actions to a native input.",
    "leading · trailing · value · onValueChange",
  ],
  [
    "Textarea",
    icons.Text,
    "多行输入",
    "Write longer text with vertical resizing.",
    "rows · placeholder · onChange",
  ],
  [
    "Field",
    icons.Tag,
    "表单字段",
    "Wrap a single control in a label with help or validation text.",
    "label · hint · error",
  ],
  [
    "NumberField",
    icons.Hash,
    "数字输入",
    "Step through a bounded number using buttons or the keyboard.",
    "value · min · max · step · onValueChange",
  ],
  [
    "RangeSlider",
    icons.SlidersHorizontal,
    "范围滑块",
    "Adjust a lower and an upper limit without crossing the two handles.",
    "value · min · max · labels · onValueChange",
  ],
  [
    "PasswordInput",
    icons.KeyRound,
    "密码输入",
    "Reveal and conceal a password with an accessible toggle.",
    "showLabel · hideLabel · onValueChange",
  ],
  [
    "PinInput",
    icons.RectangleEllipsis,
    "验证码",
    "Enter or paste digits into one field with separate visual slots.",
    "length · value · onValueChange",
  ],
  [
    "ColorPicker",
    icons.Palette,
    "颜色选择器",
    "Drag to change saturation and brightness, adjust hue or edit HEX and RGB. Press Escape to restore the original color.",
    "value · defaultValue · swatches · name · disabled · onValueChange",
  ],
  [
    "DatePicker",
    icons.Calendar,
    "日期选择器",
    "Choose a date in the glass calendar. Click the heading for months and years, or move with the arrow keys and press Enter. Values use YYYY-MM-DD.",
    "value · defaultValue · min · max · step · required · lang · onValueChange",
  ],
  [
    "Select",
    icons.ChevronsUpDown,
    "选择器",
    "Use the arrow keys or type to highlight a city. Press Enter to select it or Escape to cancel.",
    "children · name · value · defaultValue · disabled · required · onValueChange",
  ],
  [
    "Combobox",
    icons.ListFilter,
    "组合框",
    "Type to filter the glass menu, then use the arrow keys and Enter to pick a city. Press Escape to keep your own text.",
    "options · placeholder · toggleLabel · value · defaultValue · onValueChange",
  ],
  [
    "Tabs",
    icons.PanelTop,
    "标签页",
    "Navigate panels with arrows, Home and End.",
    "items · value · defaultValue · onValueChange",
  ],
  ["Breadcrumb", icons.ChevronsRight, "面包屑", "Link to the parent levels of a page.", "items"],
  [
    "Pagination",
    icons.Ellipsis,
    "分页",
    "Step through a moving window of page numbers.",
    "page · defaultPage · count · onPageChange",
  ],
  [
    "Steps",
    icons.ListOrdered,
    "步骤条",
    "Display progress through an ordered sequence. The first step is zero.",
    "items · current",
  ],
  [
    "DropdownMenu",
    icons.Menu,
    "下拉菜单",
    "Open a list of actions with focus management and Escape dismissal.",
    "trigger · items · align · onOpenChange",
  ],
  [
    "Dialog",
    icons.AppWindow,
    "对话框",
    "Open a native modal dialog with a title and optional description.",
    "trigger · title · description · open · onOpenChange",
  ],
  [
    "Popover",
    icons.MessageSquare,
    "弹出层",
    "Anchor content to a button, with viewport collision detection.",
    "trigger · align · open · onOpenChange",
  ],
  [
    "Sheet",
    icons.PanelRight,
    "侧边面板",
    "Show settings in a side panel with modal keyboard focus.",
    "side · trigger · title · open · onOpenChange",
  ],
  [
    "Drawer",
    icons.PanelBottom,
    "底部抽屉",
    "Present a short task from the bottom of the viewport.",
    "trigger · title · open · onOpenChange",
  ],
  [
    "Tooltip",
    icons.MessageCircle,
    "工具提示",
    "Reveal a hint on hover or focus. Press Escape to dismiss.",
    "content · children",
  ],
  [
    "Toast",
    icons.Bell,
    "消息提示",
    "Announce a temporary status. Set duration to zero to keep it open.",
    "open · duration · onOpenChange",
  ],
  [
    "Command",
    icons.Command,
    "命令面板",
    "Filter actions by name, then select one with the keyboard.",
    "trigger · title · items · placeholder · empty",
  ],
  [
    "Glass",
    icons.Layers,
    "玻璃容器",
    "Build your own surface with adjustable blur, tint and rim refraction.",
    "radius · finish · blur · tint · refraction · highlight",
  ],
  [
    "Card",
    icons.Square,
    "卡片",
    "Group content with an optional title and footer.",
    "title · footer · radius",
  ],
  [
    "Avatar",
    icons.User,
    "头像",
    "Show a profile photo with an initials fallback.",
    "src · alt · size · fallback",
  ],
  [
    "AvatarGroup",
    icons.Users,
    "头像组",
    "Stack profiles and count the remaining avatars.",
    "limit · children",
  ],
  [
    "Badge",
    icons.Badge,
    "徽标",
    "Label status with a compact glass or tinted surface.",
    "tone · children",
  ],
  [
    "Chip",
    icons.Tag,
    "标签",
    "Show a removable tag with a custom accessible label.",
    "onRemove · removeLabel",
  ],
  ["Kbd", icons.Keyboard, "快捷键", "Display individual keyboard keys and shortcuts.", "children"],
  ["Progress", icons.Minus, "进度条", "Show progress along a horizontal track.", "value · max"],
  [
    "ProgressRing",
    icons.CircleDashed,
    "环形进度",
    "Show progress with a circular meter and optional custom label.",
    "value · max · children",
  ],
  [
    "Spinner",
    icons.Loader,
    "加载指示器",
    "Indicate pending work with an accessible status.",
    "aria-label · style",
  ],
  [
    "Skeleton",
    icons.RectangleHorizontal,
    "骨架屏",
    "Reserve space while content loads.",
    "style · className",
  ],
  [
    "Separator",
    icons.SeparatorHorizontal,
    "分隔线",
    "Separate content horizontally or vertically.",
    "vertical",
  ],
  [
    "Carousel",
    icons.GalleryHorizontal,
    "轮播",
    "Step through a collection of slides with wrapping navigation.",
    "index · defaultIndex · onIndexChange",
  ],
  [
    "Table",
    icons.Table,
    "表格",
    "Present native table markup inside a scrollable panel.",
    "children · aria-label",
  ],
  [
    "Collapsible",
    icons.ChevronDown,
    "展开面板",
    "Disclose supporting information with a native details element.",
    "title · open · onToggle",
  ],
  [
    "Accordion",
    icons.ListCollapse,
    "手风琴",
    "Expand one or more sections of related content.",
    "items · multiple · defaultValue",
  ],
  [
    "ScrollArea",
    icons.Scroll,
    "滚动区",
    "Drag the glass thumb or scroll with a keyboard, trackpad, wheel or touch.",
    "style · tabIndex · onScroll · radius",
  ],
  [
    "Alert",
    icons.Info,
    "警告",
    "Announce an important message with an alert role.",
    "title · children",
  ],
  [
    "Empty",
    icons.Inbox,
    "空状态",
    "Explain an empty view with a title, icon and action.",
    "icon · title · children",
  ],
  [
    "AspectRatio",
    icons.Proportions,
    "宽高比",
    "Reserve a responsive box at a fixed width-to-height ratio.",
    "ratio · style",
  ],
  [
    "MetricCard",
    icons.TrendingUp,
    "指标卡",
    "Pair a headline value with its percentage change and a compact trend line.",
    "title · value · change · data · lineColor · finish",
  ],
  [
    "AreaChart",
    icons.ChartArea,
    "面积图",
    "Compare continuous series with translucent fills. Select legend items to isolate a trend.",
    "title · labels · series · curve · height · showLegend · formatValue · finish",
  ],
  [
    "PieChart",
    icons.ChartPie,
    "饼图与环形图",
    "Show each category’s share of a total. Set innerRadius to zero for a solid pie.",
    "title · data · innerRadius · centerLabel · height · showLegend · formatValue · finish",
  ],
  [
    "BarChart",
    icons.ChartColumn,
    "柱状图",
    "Compare categories with grouped or stacked bars. Positive and negative values stack separately.",
    "title · labels · series · stacked · height · showLegend · formatValue · finish",
  ],
  [
    "LineChart",
    icons.ChartLine,
    "折线图",
    "Trace one or more trends using smooth, linear or stepped lines.",
    "title · labels · series · curve · height · showLegend · formatValue · finish",
  ],
  [
    "RadarChart",
    icons.Radar,
    "雷达图",
    "Compare profiles across three or more dimensions on a common scale.",
    "title · labels · series · max · height · showLegend · formatValue · finish",
  ],
  [
    "RadialChart",
    icons.ChartNoAxesCombined,
    "径向图",
    "Track progress against a shared goal using concentric rings.",
    "title · data · max · height · showLegend · formatValue · finish",
  ],
  [
    "VideoPlayer",
    icons.Clapperboard,
    "视频播放器",
    "Play inline with a floating control bar, a caption track, speed selection and fullscreen playback.",
    "src · title · poster · playsInline · autoPlay · muted · loop · preload · onTimeUpdate · onEnded · finish",
  ],
  [
    "AudioPlayer",
    icons.AudioLines,
    "音频播放器",
    "Pair cover art with a seekable waveform, ten-second skips, playback speed and repeat.",
    "src · title · artist · cover · waveform · autoPlay · muted · loop · preload · onTimeUpdate · onEnded · finish",
  ],
]

function snippet(name: string) {
  const body =
    "export function " +
    name +
    "Demo" +
    code
      .split("export function " + name + "Demo")[1]
      .split("export function")[0]
      .trimEnd()
  const identifiers = body.replace(/"[^"]*"/g, "")
  const imports = code
    .slice(0, code.indexOf("export function"))
    .replace(/import\s*\{([^}]+)\}\s*from\s*"([^"]+)";?/g, (_, list: string, source: string) => {
      const used = list
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s && new RegExp("\\b" + s + "\\b").test(identifiers))
      return used.length
        ? "import { " +
            used.join(", ") +
            ' } from "' +
            (source.startsWith(".") ? "@liquiduikit/react" : source) +
            '"'
        : ""
    })
    .trim()
  return '"use client"\n\n' + imports + "\n\n" + body
}
export const catalog = entries.map(([name, Icon, zh, description], i) => ({
  name,
  Icon,
  zh,
  description,
  props: api[name],
  Demo: demos[`${name}Demo`],
  source: snippet(name),
  title: name.replace(/([a-z])([A-Z])/g, "$1 $2"),
  id: name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase(),
  scene: sceneNames[(i + Math.floor(i / 9) * 4) % sceneNames.length],
}))
export type Entry = (typeof catalog)[number]

export const charts = catalog.filter(({ name }) => name.endsWith("Chart") || name === "MetricCard")
export const players = catalog.filter(({ name }) => name.endsWith("Player"))
