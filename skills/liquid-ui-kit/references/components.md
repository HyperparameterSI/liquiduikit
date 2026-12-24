# @liquiduikit/react 0.1.0

Generated from the gallery and public types. Each example is independent.

## Button · 按钮

Trigger an action with press feedback, a loading state and four finishes.

- `size?: "sm" | "md" | "lg"`
- `variant?: "glass" | "primary" | "danger" | "ghost"`
- `finish?: "clear" | "frosted"`
- `loading?: boolean`
- `onClick?: MouseEventHandler<HTMLButtonElement>`

```tsx
"use client"

import { useState } from "react"
import { Plus, Check } from "lucide-react"
import { Button } from "@liquiduikit/react"

export function ButtonDemo() {
  const [added, set] = useState(false)
  return (
    <Button size="lg" onClick={() => set(!added)}>
      {added ? <Check size={22} /> : <Plus size={22} />}
      {added ? "Added" : "Add new"}
    </Button>
  )
}
```

## Switch · 开关

Change a binary setting with a native checkbox and a sliding glass thumb.

- `checked?: boolean`
- `defaultChecked?: boolean`
- `onCheckedChange?: ((checked: boolean) => void)`
- `size?: "sm" | "md" | "lg"`

```tsx
"use client"

import { Switch } from "@liquiduikit/react"

export function SwitchDemo() {
  return <Switch aria-label="Notifications" size="lg" defaultChecked />
}
```

## Slider · 滑块

Drag the thumb or use the arrow keys to adjust a numeric value.

- `value?: number`
- `defaultValue?: number`
- `onValueChange?: ((n: number) => void)`
- `min?: number`
- `max?: number`
- `step?: string | number`

```tsx
"use client"

import { useState } from "react"
import { Volume2, VolumeX } from "lucide-react"
import { Slider } from "@liquiduikit/react"

export function SliderDemo() {
  const [volume, set] = useState(62)
  return (
    <div style={{ display: "flex", gap: 13, alignItems: "center", width: "82%", maxWidth: 268 }}>
      {volume ? (
        <Volume2 size={23} style={{ flexShrink: 0 }} />
      ) : (
        <VolumeX size={23} style={{ flexShrink: 0 }} />
      )}
      <Slider aria-label="Volume" value={volume} onValueChange={set} style={{ flex: 1 }} />
    </div>
  )
}
```

## SearchInput · 搜索框

Use the native search field with a magnifying glass or your own leading icon.

- `placeholder?: string`
- `leading?: ReactNode`
- `onValueChange?: ((text: string) => void)`

```tsx
"use client"

import { SearchInput } from "@liquiduikit/react"

export function SearchInputDemo() {
  return (
    <SearchInput
      aria-label="Search"
      placeholder="Search..."
      style={{ width: "82%", maxWidth: 270 }}
    />
  )
}
```

## Dock · 程序坞

Switch between destinations using icons, arrow keys or touch.

- `items: Choice[]`
- `value?: string`
- `onValueChange?: ((value: string) => void)`

```tsx
"use client"

import { Home, Compass, Bell, User } from "lucide-react"
import { Dock } from "@liquiduikit/react"

export function DockDemo() {
  return (
    <Dock
      aria-label="Navigation"
      items={[
        { value: "home", label: <Home aria-label="Home" /> },
        { value: "explore", label: <Compass aria-label="Explore" /> },
        { value: "alerts", label: <Bell aria-label="Notifications" /> },
        { value: "profile", label: <User aria-label="Profile" /> },
      ]}
    />
  )
}
```

## SegmentedControl · 分段控制器

Select one of several options with a spring-loaded indicator.

- `items: Choice[]`
- `defaultValue?: string`
- `value?: string`
- `onValueChange?: ((value: string) => void)`

```tsx
"use client"

import { SegmentedControl } from "@liquiduikit/react"

export function SegmentedControlDemo() {
  return (
    <SegmentedControl
      aria-label="Period"
      items={["Day", "Week", "Month"].map((label) => ({ label, value: label }))}
    />
  )
}
```

## IconButton · 图标按钮

Add an accessible name to a compact circular action.

- `aria-label: string`
- `variant?: "glass" | "primary" | "danger" | "ghost"`
- `size?: "sm" | "md" | "lg"`
- `onClick?: MouseEventHandler<HTMLButtonElement>`

```tsx
"use client"

import { useState } from "react"
import { Heart } from "lucide-react"
import { IconButton } from "@liquiduikit/react"

export function IconButtonDemo() {
  const [liked, set] = useState(false)
  return (
    <IconButton size="lg" aria-label="Favorite" aria-pressed={liked} onClick={() => set(!liked)}>
      <Heart fill={liked ? "currentColor" : "none"} />
    </IconButton>
  )
}
```

## ButtonGroup · 按钮组

Keep related actions on a single piece of glass.

- `aria-label?: string`
- `children?: ReactNode`

```tsx
"use client"

import { useState } from "react"
import { Sun, Cloud, Moon } from "lucide-react"
import { IconButton, ButtonGroup } from "@liquiduikit/react"

export function ButtonGroupDemo() {
  const [active, set] = useState("Sun")
  return (
    <ButtonGroup aria-label="Weather">
      {[Sun, Cloud, Moon].map((Icon, i) => {
        const name = ["Sun", "Cloud", "Moon"][i]
        return (
          <IconButton
            key={name}
            aria-label={name}
            aria-pressed={name === active}
            onClick={() => set(name)}
          >
            <Icon size={21} />
          </IconButton>
        )
      })}
    </ButtonGroup>
  )
}
```

## Checkbox · 复选框

Check a form option with a drawn tick and tactile feedback.

- `checked?: boolean`
- `defaultChecked?: boolean`
- `onCheckedChange?: ((checked: boolean) => void)`
- `size?: "sm" | "md" | "lg"`

```tsx
"use client"

import { Checkbox } from "@liquiduikit/react"

export function CheckboxDemo() {
  return (
    <label style={{ display: "flex", gap: 10, alignItems: "center" }}>
      <Checkbox defaultChecked />
      Remember me
    </label>
  )
}
```

## RadioGroup · 单选组

Choose one option in a named form group.

- `items: Choice[]`
- `name?: string`
- `value?: string`
- `onValueChange?: ((value: string) => void)`

```tsx
"use client"

import { RadioGroup } from "@liquiduikit/react"

export function RadioGroupDemo() {
  return (
    <RadioGroup
      aria-label="Plan"
      defaultValue="Pro"
      items={["Free", "Pro", "Team"].map((label) => ({ label, value: label }))}
    />
  )
}
```

## Toggle · 切换按钮

Keep a button pressed until the next activation.

- `pressed?: boolean`
- `defaultPressed?: boolean`
- `onPressedChange?: ((pressed: boolean) => void)`

```tsx
"use client"

import { Bookmark } from "lucide-react"
import { Toggle } from "@liquiduikit/react"

export function ToggleDemo() {
  return (
    <Toggle>
      <Bookmark size={17} />
      Bookmark
    </Toggle>
  )
}
```

## ToggleGroup · 多选按钮组

Toggle several values independently in a compact row.

- `items: Choice[]`
- `value?: string[]`
- `defaultValue?: string[]`
- `onValueChange?: ((items: string[]) => void)`

```tsx
"use client"

import { ToggleGroup } from "@liquiduikit/react"

export function ToggleGroupDemo() {
  return (
    <ToggleGroup
      aria-label="Formatting"
      defaultValue={["bold"]}
      items={[
        { label: <b>Bold</b>, value: "bold" },
        { label: <i>Italic</i>, value: "italic" },
      ]}
    />
  )
}
```

## Rating · 评分

Choose a score with radio buttons or customize the star.

- `max?: number`
- `value?: number`
- `icon?: ReactNode`
- `onValueChange?: ((rating: number) => void)`

```tsx
"use client"

import { Rating } from "@liquiduikit/react"

export function RatingDemo() {
  return <Rating aria-label="Rating" defaultValue={4} />
}
```

## Input · 输入框

Add text, leading icons or trailing actions to a native input.

- `leading?: ReactNode`
- `trailing?: ReactNode`
- `value?: string | number | readonly string[]`
- `onValueChange?: ((text: string) => void)`

```tsx
"use client"

import { Mail } from "lucide-react"
import { Input } from "@liquiduikit/react"

export function InputDemo() {
  return (
    <Input
      aria-label="Email"
      leading={<Mail size={18} />}
      type="email"
      placeholder="Email address"
    />
  )
}
```

## Textarea · 多行输入

Write longer text with vertical resizing.

- `rows?: number`
- `placeholder?: string`
- `onChange?: ChangeEventHandler<HTMLTextAreaElement, HTMLTextAreaElement>`

```tsx
"use client"

import { Textarea } from "@liquiduikit/react"

export function TextareaDemo() {
  return <Textarea aria-label="Message" placeholder="Write a message…" />
}
```

## Field · 表单字段

Wrap a single control in a label with help or validation text.

- `label: ReactNode`
- `hint?: ReactNode`
- `error?: ReactNode`

```tsx
"use client"

import { Input, Field } from "@liquiduikit/react"

export function FieldDemo() {
  return (
    <Field label="Username" hint="Choose a public name.">
      <Input placeholder="@liquid" />
    </Field>
  )
}
```

## NumberField · 数字输入

Step through a bounded number using buttons or the keyboard.

- `value?: number`
- `min?: number`
- `max?: number`
- `step?: number`
- `onValueChange?: ((n: number) => void)`

```tsx
"use client"

import { NumberField } from "@liquiduikit/react"

export function NumberFieldDemo() {
  return <NumberField aria-label="Quantity" min={1} max={20} defaultValue={3} />
}
```

## RangeSlider · 范围滑块

Adjust a lower and an upper limit without crossing the two handles.

- `value?: [number, number]`
- `min?: number`
- `max?: number`
- `labels?: [string, string]`
- `onValueChange?: ((next: [number, number]) => void)`

```tsx
"use client"

import { useState } from "react"

import { RangeSlider } from "@liquiduikit/react"

export function RangeSliderDemo() {
  const [range, set] = useState<[number, number]>([20, 75])
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: 4 }}>
      <output>
        {range[0]} – {range[1]}
      </output>
      <RangeSlider
        aria-label="Price"
        labels={["Lowest price", "Highest price"]}
        value={range}
        onValueChange={set}
      />
    </div>
  )
}
```

## PasswordInput · 密码输入

Reveal and conceal a password with an accessible toggle.

- `showLabel?: string`
- `hideLabel?: string`
- `onValueChange?: ((text: string) => void)`

```tsx
"use client"

import { PasswordInput } from "@liquiduikit/react"

export function PasswordInputDemo() {
  return <PasswordInput aria-label="Password" placeholder="Password" />
}
```

## PinInput · 验证码

Enter or paste digits into one field with separate visual slots.

- `length?: number`
- `value?: string`
- `onValueChange?: ((v: string) => void)`

```tsx
"use client"

import { PinInput } from "@liquiduikit/react"

export function PinInputDemo() {
  return <PinInput aria-label="Verification code" defaultValue="28" />
}
```

## ColorPicker · 颜色选择器

Drag to change saturation and brightness, adjust hue or edit HEX and RGB. Press Escape to restore the original color.

- `value?: string`
- `defaultValue?: string`
- `swatches?: readonly string[]`
- `name?: string`
- `disabled?: boolean`
- `onValueChange?: ((text: string) => void)`

```tsx
"use client"

import { ColorPicker } from "@liquiduikit/react"

export function ColorPickerDemo() {
  return (
    <form>
      <ColorPicker aria-label="Accent" name="accent" defaultValue="#56baff" />
    </form>
  )
}
```

## DatePicker · 日期选择器

Choose a date in the glass calendar. Click the heading for months and years, or move with the arrow keys and press Enter. Values use YYYY-MM-DD.

- `value?: string | number | readonly string[]`
- `defaultValue?: string | number | readonly string[]`
- `min?: string | number`
- `max?: string | number`
- `step?: string | number`
- `required?: boolean`
- `lang?: string`
- `onValueChange?: ((text: string) => void)`

```tsx
"use client"

import { DatePicker } from "@liquiduikit/react"

export function DatePickerDemo() {
  return (
    <form>
      <DatePicker aria-label="Departure" name="departure" defaultValue="2026-09-18" />
    </form>
  )
}
```

## Select · 选择器

Use the arrow keys or type to highlight a city. Press Enter to select it or Escape to cancel.

- `children?: ReactNode`
- `name?: string`
- `value?: string | number | readonly string[]`
- `defaultValue?: string | number | readonly string[]`
- `disabled?: boolean`
- `required?: boolean`
- `onValueChange?: ((value: string) => void)`

```tsx
"use client"

import { Select } from "@liquiduikit/react"

export function SelectDemo() {
  return (
    <form>
      <Select aria-label="Location" name="city" defaultValue="Kyoto">
        <option>Paris</option>
        <option>Kyoto</option>
        <option>Seattle</option>
      </Select>
    </form>
  )
}
```

## Combobox · 组合框

Type to filter the glass menu, then use the arrow keys and Enter to pick a city. Press Escape to keep your own text.

- `options: readonly string[]`
- `placeholder?: string`
- `toggleLabel?: string`
- `value?: string | number | readonly string[]`
- `defaultValue?: string | number | readonly string[]`
- `onValueChange?: ((text: string) => void)`

```tsx
"use client"

import { useState } from "react"

import { Combobox } from "@liquiduikit/react"

export function ComboboxDemo() {
  const [city, setCity] = useState("")
  return (
    <Combobox
      aria-label="City"
      value={city}
      onValueChange={setCity}
      options={["Amsterdam", "Barcelona", "Bangkok", "London", "Lisbon"]}
      placeholder="Find a city"
    />
  )
}
```

## Tabs · 标签页

Navigate panels with arrows, Home and End.

- `items: (Choice & { content: ReactNode; })[]`
- `value?: string`
- `defaultValue?: string`
- `onValueChange?: ((value: string) => void)`

```tsx
"use client"

import { Tabs } from "@liquiduikit/react"

export function TabsDemo() {
  return (
    <Tabs
      aria-label="Inbox"
      items={[
        { label: "Inbox", value: "in", content: "3 new messages" },
        { label: "Sent", value: "out", content: "12 sent messages" },
      ]}
    />
  )
}
```

## Breadcrumb · 面包屑

Link to the parent levels of a page.

- `items: { label: ReactNode; href?: string | undefined; }[]`

```tsx
"use client"

import { Breadcrumb } from "@liquiduikit/react"

export function BreadcrumbDemo() {
  return (
    <Breadcrumb
      items={[
        { label: "Library", href: "#components" },
        { label: "Button", href: "#button" },
        { label: "Preview" },
      ]}
    />
  )
}
```

## Pagination · 分页

Step through a moving window of page numbers.

- `page?: number`
- `defaultPage?: number`
- `count: number`
- `onPageChange?: ((n: number) => void)`

```tsx
"use client"

import { Pagination } from "@liquiduikit/react"

export function PaginationDemo() {
  return <Pagination count={9} defaultPage={2} />
}
```

## Steps · 步骤条

Display progress through an ordered sequence. The first step is zero.

- `items: ReactNode[]`
- `current: number`

```tsx
"use client"

import { Steps } from "@liquiduikit/react"

export function StepsDemo() {
  return <Steps current={1} items={["Account", "Details", "Review"]} />
}
```

## DropdownMenu · 下拉菜单

Open a list of actions with focus management and Escape dismissal.

- `trigger?: ReactNode`
- `items: Action[]`
- `align?: "center" | "start" | "end"`
- `onOpenChange?: ((open: boolean) => void)`

```tsx
"use client"

import { useState } from "react"
import { Trash2, Copy, ChevronDown } from "lucide-react"
import { DropdownMenu } from "@liquiduikit/react"

export function DropdownMenuDemo() {
  const [choice, set] = useState("Actions")
  return (
    <DropdownMenu
      aria-label="Actions"
      trigger={
        <>
          {choice}
          <ChevronDown size={17} />
        </>
      }
      items={[
        { label: "Copy", icon: <Copy size={16} />, onSelect: () => set("Copied") },
        { label: "Delete", icon: <Trash2 size={16} />, onSelect: () => set("Deleted") },
      ]}
    />
  )
}
```

## Dialog · 对话框

Open a native modal dialog with a title and optional description.

- `trigger?: ReactNode`
- `title: ReactNode`
- `description?: ReactNode`
- `open?: boolean`
- `onOpenChange?: ((open: boolean) => void)`

```tsx
"use client"

import { Share, Send } from "lucide-react"
import { Button, Input, Dialog } from "@liquiduikit/react"

export function DialogDemo() {
  return (
    <Dialog
      trigger={
        <>
          <Share size={17} />
          Share
        </>
      }
      title="Share project"
      description="Send an invitation by email."
    >
      {(close) => (
        <form
          style={{ display: "grid", gap: 16 }}
          onSubmit={(event) => {
            event.preventDefault()
            close()
          }}
        >
          <Input required type="email" aria-label="Email" placeholder="Email address" />
          <Button type="submit" variant="primary">
            <Send size={16} />
            Invite
          </Button>
        </form>
      )}
    </Dialog>
  )
}
```

## Popover · 弹出层

Anchor content to a button, with viewport collision detection.

- `trigger?: ReactNode`
- `align?: "center" | "start" | "end"`
- `open?: boolean`
- `onOpenChange?: ((open: boolean) => void)`

```tsx
"use client"

import { Switch, Popover } from "@liquiduikit/react"

export function PopoverDemo() {
  return (
    <Popover trigger="Display">
      <label style={{ display: "flex", alignItems: "center", gap: 14 }}>
        Auto brightness
        <Switch defaultChecked />
      </label>
    </Popover>
  )
}
```

## Sheet · 侧边面板

Show settings in a side panel with modal keyboard focus.

- `side?: "center" | "left" | "right" | "bottom"`
- `trigger?: ReactNode`
- `title: ReactNode`
- `open?: boolean`
- `onOpenChange?: ((open: boolean) => void)`

```tsx
"use client"

import { Settings } from "lucide-react"
import { Switch, Input, Field, Sheet } from "@liquiduikit/react"

export function SheetDemo() {
  return (
    <Sheet
      trigger={
        <>
          <Settings size={18} />
          Settings
        </>
      }
      title="Settings"
    >
      <Field label="Name">
        <Input defaultValue="Alex" />
      </Field>
      <label>
        Sync files <Switch defaultChecked />
      </label>
    </Sheet>
  )
}
```

## Drawer · 底部抽屉

Present a short task from the bottom of the viewport.

- `trigger?: ReactNode`
- `title: ReactNode`
- `open?: boolean`
- `onOpenChange?: ((open: boolean) => void)`

```tsx
"use client"

import { SegmentedControl, Drawer } from "@liquiduikit/react"

export function DrawerDemo() {
  return (
    <Drawer trigger="Open drawer" title="Choose a theme">
      {(close) => (
        <SegmentedControl
          aria-label="Theme"
          onValueChange={close}
          items={["Light", "Dark", "Auto"].map((label) => ({ label, value: label }))}
        />
      )}
    </Drawer>
  )
}
```

## Tooltip · 工具提示

Reveal a hint on hover or focus. Press Escape to dismiss.

- `content: ReactNode`
- `children?: ReactNode`

```tsx
"use client"

import { Ellipsis } from "lucide-react"
import { Tooltip } from "@liquiduikit/react"

export function TooltipDemo() {
  return (
    <Tooltip content="More options">
      <Ellipsis size={32} />
    </Tooltip>
  )
}
```

## Toast · 消息提示

Announce a temporary status. Set duration to zero to keep it open.

- `open?: boolean`
- `duration?: number`
- `onOpenChange?: ((open: boolean) => void)`

```tsx
"use client"

import { useState } from "react"

import { Button, Toast } from "@liquiduikit/react"

export function ToastDemo() {
  const [open, set] = useState(false)
  return open ? (
    <Toast onOpenChange={set}>Saved to library</Toast>
  ) : (
    <Button onClick={() => set(true)}>Show toast</Button>
  )
}
```

## Command · 命令面板

Filter actions by name, then select one with the keyboard.

- `trigger?: ReactNode`
- `title: ReactNode`
- `items: Action[]`
- `placeholder?: string`
- `empty?: ReactNode`

```tsx
"use client"

import { useState } from "react"

import { Command } from "@liquiduikit/react"

export function CommandDemo() {
  const [city, set] = useState("Choose a city")
  return (
    <Command
      trigger={city}
      title="Cities"
      items={["London", "Tokyo", "Paris", "Seoul"].map((label) => ({
        label,
        onSelect: () => set(label),
      }))}
    />
  )
}
```

## Glass · 玻璃容器

Build your own surface with adjustable blur, tint and rim refraction.

- `radius?: string | number`
- `finish?: "clear" | "frosted"`
- `blur?: number`
- `tint?: number`
- `refraction?: number`
- `highlight?: boolean`

```tsx
"use client"

import { Layers } from "lucide-react"
import { Glass } from "@liquiduikit/react"

export function GlassDemo() {
  return (
    <Glass radius={32} style={{ padding: "28px 44px" }}>
      <Layers size={36} />
    </Glass>
  )
}
```

## Card · 卡片

Group content with an optional title and footer.

- `title?: ReactNode`
- `footer?: ReactNode`
- `radius?: string | number`

```tsx
"use client"

import { Sun } from "lucide-react"
import { Card } from "@liquiduikit/react"

export function CardDemo() {
  return (
    <Card title="San Francisco" style={{ width: 210 }}>
      <Sun size={24} />
      22° · Clear skies
    </Card>
  )
}
```

## Avatar · 头像

Show a profile photo with an initials fallback.

- `src?: string`
- `alt: string`
- `size?: number`
- `fallback?: ReactNode`

```tsx
"use client"

import { Avatar } from "@liquiduikit/react"

export function AvatarDemo() {
  return <Avatar size={72} alt="River Hayes" />
}
```

## AvatarGroup · 头像组

Stack profiles and count the remaining avatars.

- `limit?: number`
- `children?: ReactNode`

```tsx
"use client"

import { Avatar, AvatarGroup } from "@liquiduikit/react"

export function AvatarGroupDemo() {
  return (
    <AvatarGroup limit={3}>
      {["Ava", "Lea", "Leo", "Kai", "Bo"].map((alt) => (
        <Avatar key={alt} alt={alt} />
      ))}
    </AvatarGroup>
  )
}
```

## Badge · 徽标

Label status with a compact glass or tinted surface.

- `tone?: "glass" | "positive" | "negative" | "accent"`
- `children?: ReactNode`

```tsx
"use client"

import { Star } from "lucide-react"
import { Badge } from "@liquiduikit/react"

export function BadgeDemo() {
  return (
    <Badge>
      <Star fill="currentColor" size={14} />
      Featured
    </Badge>
  )
}
```

## Chip · 标签

Show a removable tag with a custom accessible label.

- `onRemove?: (() => void)`
- `removeLabel?: string`

```tsx
"use client"

import { useState } from "react"

import { Button, Chip } from "@liquiduikit/react"

export function ChipDemo() {
  const [tag, set] = useState(true)
  return tag ? (
    <Chip onRemove={() => set(false)}>Design</Chip>
  ) : (
    <Button size="sm" onClick={() => set(true)}>
      Add tag
    </Button>
  )
}
```

## Kbd · 快捷键

Display individual keyboard keys and shortcuts.

- `children?: ReactNode`

```tsx
"use client"

import { ArrowUp } from "lucide-react"
import { Kbd } from "@liquiduikit/react"

export function KbdDemo() {
  return (
    <div style={{ display: "flex", gap: 6 }}>
      <Kbd>⌘</Kbd>
      <Kbd>
        <ArrowUp size={15} />
      </Kbd>
      <Kbd>K</Kbd>
    </div>
  )
}
```

## Progress · 进度条

Show progress along a horizontal track.

- `value: number`
- `max?: number`

```tsx
"use client"

import { Progress } from "@liquiduikit/react"

export function ProgressDemo() {
  return <Progress aria-label="Upload" value={68} />
}
```

## ProgressRing · 环形进度

Show progress with a circular meter and optional custom label.

- `value: number`
- `max?: number`
- `children?: ReactNode`

```tsx
"use client"

import { ProgressRing } from "@liquiduikit/react"

export function ProgressRingDemo() {
  return <ProgressRing aria-label="Storage" value={72} />
}
```

## Spinner · 加载指示器

Indicate pending work with an accessible status.

- `aria-label?: string`
- `style?: CSSProperties`

```tsx
"use client"

import { Spinner } from "@liquiduikit/react"

export function SpinnerDemo() {
  return <Spinner aria-label="Loading" style={{ fontSize: 28 }} />
}
```

## Skeleton · 骨架屏

Reserve space while content loads.

- `style?: CSSProperties`
- `className?: string`

```tsx
"use client"

import { Skeleton } from "@liquiduikit/react"

export function SkeletonDemo() {
  return (
    <div style={{ display: "grid", gap: 10, width: 170 }}>
      <Skeleton />
      <Skeleton style={{ width: "65%" }} />
    </div>
  )
}
```

## Separator · 分隔线

Separate content horizontally or vertically.

- `vertical?: boolean`

```tsx
"use client"

import { Separator } from "@liquiduikit/react"

export function SeparatorDemo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      Design
      <Separator vertical />
      Code
    </div>
  )
}
```

## Carousel · 轮播

Step through a collection of slides with wrapping navigation.

- `index?: number`
- `defaultIndex?: number`
- `onIndexChange?: ((i: number) => void)`

```tsx
"use client"

import { Carousel } from "@liquiduikit/react"

export function CarouselDemo() {
  return (
    <Carousel aria-label="Destinations">
      <span>Oslo</span>
      <span>Hanoi</span>
      <span>Berlin</span>
    </Carousel>
  )
}
```

## Table · 表格

Present native table markup inside a scrollable panel.

- `children?: ReactNode`
- `aria-label?: string`

```tsx
"use client"

import { Table } from "@liquiduikit/react"

export function TableDemo() {
  return (
    <Table aria-label="Weather">
      <thead>
        <tr>
          <th>City</th>
          <th>High</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Athens</td>
          <td>28°C</td>
        </tr>
        <tr>
          <td>London</td>
          <td>17°C</td>
        </tr>
      </tbody>
    </Table>
  )
}
```

## Collapsible · 展开面板

Disclose supporting information with a native details element.

- `title: ReactNode`
- `open?: boolean`
- `onToggle?: ToggleEventHandler<HTMLDetailsElement>`

```tsx
"use client"

import { Collapsible } from "@liquiduikit/react"

export function CollapsibleDemo() {
  return (
    <Collapsible title="Details" style={{ width: 210 }}>
      Built with React.
    </Collapsible>
  )
}
```

## Accordion · 手风琴

Expand one or more sections of related content.

- `items: { title: ReactNode; content: ReactNode; }[]`
- `multiple?: boolean`
- `defaultValue?: number`

```tsx
"use client"

import { Accordion } from "@liquiduikit/react"

export function AccordionDemo() {
  return (
    <Accordion
      style={{ width: 235 }}
      items={[
        { title: "Platform", content: "React on the web." },
        { title: "Styling", content: "CSS variables." },
      ]}
    />
  )
}
```

## ScrollArea · 滚动区

Drag the glass thumb or scroll with a keyboard, trackpad, wheel or touch.

- `style?: CSSProperties`
- `tabIndex?: number`
- `onScroll?: UIEventHandler<HTMLDivElement>`
- `radius?: string | number`

```tsx
"use client"

import { ScrollArea } from "@liquiduikit/react"

export function ScrollAreaDemo() {
  return (
    <ScrollArea aria-label="Cities" style={{ maxHeight: 134, width: 190 }}>
      {["Paris", "Tokyo", "Seattle", "Montreal", "Seoul", "London", "Milan"].map((name) => (
        <span key={name}>{name}</span>
      ))}
    </ScrollArea>
  )
}
```

## Alert · 警告

Announce an important message with an alert role.

- `title?: ReactNode`
- `children?: ReactNode`

```tsx
"use client"

import { Alert } from "@liquiduikit/react"

export function AlertDemo() {
  return <Alert title="Update complete">All files are up to date.</Alert>
}
```

## Empty · 空状态

Explain an empty view with a title, icon and action.

- `icon?: ReactNode`
- `title: ReactNode`
- `children?: ReactNode`

```tsx
"use client"

import { Inbox } from "lucide-react"
import { Empty } from "@liquiduikit/react"

export function EmptyDemo() {
  return (
    <Empty title="No messages" icon={<Inbox />}>
      Your inbox is clear.
    </Empty>
  )
}
```

## AspectRatio · 宽高比

Reserve a responsive box at a fixed width-to-height ratio.

- `ratio?: number`
- `style?: CSSProperties`

```tsx
"use client"

import { Glass, AspectRatio } from "@liquiduikit/react"

export function AspectRatioDemo() {
  return (
    <AspectRatio ratio={16 / 9} style={{ width: 185 }}>
      <Glass style={{ display: "grid", placeItems: "center", height: "100%" }}>16 : 9</Glass>
    </AspectRatio>
  )
}
```

## MetricCard · 指标卡

Pair a headline value with its percentage change and a compact trend line.

- `title: string`
- `value: string | number`
- `change?: number`
- `data?: readonly number[]`
- `lineColor?: string`
- `finish?: "clear" | "frosted"`

```tsx
"use client"

import { MetricCard } from "@liquiduikit/react"

export function MetricCardDemo({ index = 0, zh = false }: { index?: number; zh?: boolean } = {}) {
  const metrics = [
    {
      title: zh ? "访客数" : "Visitors",
      value: "24,891",
      change: 18.4,
      data: [12, 16, 14, 22, 19, 25, 17, 22, 28, 26, 34, 31, 42],
    },
    {
      title: zh ? "转化次数" : "Conversions",
      value: "1,432",
      change: 9.6,
      data: [15, 13, 17, 21, 18, 24, 31, 22, 25, 32, 30, 37, 41],
    },
    {
      title: zh ? "跳出率" : "Bounce rate",
      value: "32.8%",
      change: -4.2,
      data: [42, 36, 40, 33, 38, 25, 24, 29, 18, 21, 15, 19, 12],
    },
  ]
  return <MetricCard {...metrics[index]} lineColor={`var(--lg-chart-${index + 1})`} />
}
```

## AreaChart · 面积图

Compare continuous series with translucent fills. Select legend items to isolate a trend.

- `title: string`
- `labels: readonly string[]`
- `series: readonly ChartSeries[]`
- `curve?: "step" | "smooth" | "linear"`
- `height?: number`
- `showLegend?: boolean`
- `formatValue?: ((value: number) => string)`
- `finish?: "clear" | "frosted"`

```tsx
"use client"

import { AreaChart } from "@liquiduikit/react"

export function AreaChartDemo({ zh = false }: { zh?: boolean } = {}) {
  return (
    <AreaChart
      title={zh ? "访问趋势" : "Visitors"}
      labels={
        zh
          ? Array.from({ length: 12 }, (_, i) => i + 1 + "月")
          : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
      }
      series={[
        {
          label: zh ? "桌面端" : "Desktop",
          values: [1040, 1960, 1530, 2750, 2300, 3040, 1980, 2450, 3360, 2570, 2860, 3520],
        },
        {
          label: zh ? "移动端" : "Mobile",
          values: [570, 1150, 810, 1380, 1140, 1930, 1360, 1730, 1560, 2050, 1400, 2380],
        },
      ]}
    />
  )
}
```

## PieChart · 饼图与环形图

Show each category’s share of a total. Set innerRadius to zero for a solid pie.

- `title: string`
- `data: readonly ChartSlice[]`
- `innerRadius?: number`
- `centerLabel?: string`
- `height?: number`
- `showLegend?: boolean`
- `formatValue?: ((value: number) => string)`
- `finish?: "clear" | "frosted"`

```tsx
"use client"

import { PieChart } from "@liquiduikit/react"

export function PieChartDemo({ zh = false }: { zh?: boolean } = {}) {
  return (
    <PieChart
      title={zh ? "流量来源" : "Traffic sources"}
      centerLabel={zh ? "会话数" : "Sessions"}
      data={[
        { label: zh ? "搜索" : "Search", value: 1140 },
        { label: zh ? "直接访问" : "Direct", value: 720 },
        { label: zh ? "社交" : "Social", value: 490 },
        { label: zh ? "邮件" : "Email", value: 250 },
      ]}
    />
  )
}
```

## BarChart · 柱状图

Compare categories with grouped or stacked bars. Positive and negative values stack separately.

- `title: string`
- `labels: readonly string[]`
- `series: readonly ChartSeries[]`
- `stacked?: boolean`
- `height?: number`
- `showLegend?: boolean`
- `formatValue?: ((value: number) => string)`
- `finish?: "clear" | "frosted"`

```tsx
"use client"

import { BarChart } from "@liquiduikit/react"

export function BarChartDemo({ zh = false }: { zh?: boolean } = {}) {
  return (
    <BarChart
      title={zh ? "新增注册" : "Signups"}
      labels={
        zh
          ? ["周一", "周二", "周三", "周四", "周五", "周六", "周日"]
          : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      }
      series={[
        { label: zh ? "自然流量" : "Organic", values: [83, 138, 106, 174, 144, 111, 163] },
        { label: zh ? "付费流量" : "Paid", values: [57, 85, 65, 103, 114, 66, 97] },
      ]}
    />
  )
}
```

## LineChart · 折线图

Trace one or more trends using smooth, linear or stepped lines.

- `title: string`
- `labels: readonly string[]`
- `series: readonly ChartSeries[]`
- `curve?: "step" | "smooth" | "linear"`
- `height?: number`
- `showLegend?: boolean`
- `formatValue?: ((value: number) => string)`
- `finish?: "clear" | "frosted"`

```tsx
"use client"

import { LineChart } from "@liquiduikit/react"

export function LineChartDemo({ zh = false }: { zh?: boolean } = {}) {
  return (
    <LineChart
      title={zh ? "活跃用户" : "Active users"}
      labels={
        zh
          ? ["周一", "周二", "周三", "周四", "周五", "周六", "周日"]
          : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      }
      series={[
        { label: zh ? "本周" : "This week", values: [250, 580, 420, 780, 540, 660, 920] },
        {
          label: zh ? "上周" : "Last week",
          values: [150, 245, 350, 265, 470, 320, 510],
          color: "var(--lg-chart-3)",
        },
      ]}
    />
  )
}
```

## RadarChart · 雷达图

Compare profiles across three or more dimensions on a common scale.

- `title: string`
- `labels: readonly string[]`
- `series: readonly ChartSeries[]`
- `max?: number`
- `height?: number`
- `showLegend?: boolean`
- `formatValue?: ((value: number) => string)`
- `finish?: "clear" | "frosted"`

```tsx
"use client"

import { RadarChart } from "@liquiduikit/react"

export function RadarChartDemo({ zh = false }: { zh?: boolean } = {}) {
  return (
    <RadarChart
      title={zh ? "产品评分" : "Product score"}
      labels={
        zh
          ? ["速度", "覆盖", "易用", "价值", "信任", "设计"]
          : ["Speed", "Reach", "Ease", "Value", "Trust", "Style"]
      }
      max={100}
      series={[
        { label: zh ? "当前版本" : "Current", values: [92, 66, 93, 74, 87, 94] },
        { label: zh ? "上个版本" : "Previous", values: [61, 84, 53, 88, 47, 67] },
      ]}
    />
  )
}
```

## RadialChart · 径向图

Track progress against a shared goal using concentric rings.

- `title: string`
- `data: readonly ChartSlice[]`
- `max?: number`
- `height?: number`
- `showLegend?: boolean`
- `formatValue?: ((value: number) => string)`
- `finish?: "clear" | "frosted"`

```tsx
"use client"

import { RadialChart } from "@liquiduikit/react"

export function RadialChartDemo({ zh = false }: { zh?: boolean } = {}) {
  return (
    <RadialChart
      title={zh ? "每日目标" : "Daily goals"}
      max={100}
      formatValue={(v) => v + "%"}
      data={[
        { label: zh ? "活动" : "Move", value: 88 },
        { label: zh ? "锻炼" : "Train", value: 72 },
        { label: zh ? "站立" : "Stand", value: 54 },
      ]}
    />
  )
}
```

## VideoPlayer · 视频播放器

Play inline with a floating control bar, a caption track, speed selection and fullscreen playback.

- `src: string`
- `title?: string`
- `poster?: string`
- `playsInline?: boolean`
- `autoPlay?: boolean`
- `muted?: boolean`
- `loop?: boolean`
- `preload?: string`
- `onTimeUpdate?: ReactEventHandler<HTMLVideoElement>`
- `onEnded?: ReactEventHandler<HTMLVideoElement>`
- `finish?: "clear" | "frosted"`

```tsx
"use client"

import { VideoPlayer } from "@liquiduikit/react"

export function VideoPlayerDemo({ zh = false }: { zh?: boolean } = {}) {
  return (
    <VideoPlayer
      src="/media/postcards.mp4"
      poster="/media/poster.webp"
      title={zh ? "寄一张晚霞" : "Postcards at Dusk"}
      lang={zh ? "zh-CN" : "en"}
    >
      <track kind="captions" src="/media/postcards.vtt" srcLang="en" label="English" />
    </VideoPlayer>
  )
}
```

## AudioPlayer · 音频播放器

Pair cover art with a seekable waveform, ten-second skips, playback speed and repeat.

- `src: string`
- `title?: string`
- `artist?: string`
- `cover?: string`
- `waveform?: readonly number[]`
- `autoPlay?: boolean`
- `muted?: boolean`
- `loop?: boolean`
- `preload?: string`
- `onTimeUpdate?: ReactEventHandler<HTMLAudioElement>`
- `onEnded?: ReactEventHandler<HTMLAudioElement>`
- `finish?: "clear" | "frosted"`

```tsx
"use client"

import { AudioPlayer } from "@liquiduikit/react"

export function AudioPlayerDemo({ zh = false }: { zh?: boolean } = {}) {
  return (
    <AudioPlayer
      src="/media/afterglow.m4a"
      cover="/media/cover.webp"
      title="Afterglow"
      artist={zh ? "Liquid UI Kit · 轻磨砂原声" : "Liquid UI Kit · Frosted OST"}
      lang={zh ? "zh-CN" : "en"}
      waveform={[
        0.0, 0.03, 0.18, 0.07, 0.05, 0.13, 0.13, 0.06, 0.05, 0.09, 0.09, 0.06, 0.07, 0.13, 0.08,
        0.05, 0.09, 0.62, 0.61, 0.81, 0.79, 0.88, 0.66, 0.68, 0.75, 0.87, 0.6, 0.55, 0.59, 0.83,
        0.83, 0.49, 0.75, 0.73, 0.66, 0.37, 0.67, 0.94, 0.83, 0.34, 0.84, 0.91, 0.69, 0.36, 0.5,
        0.85, 0.8, 0.42, 0.69, 0.79, 0.52, 0.54, 0.95, 1.0, 0.7, 0.54, 0.76, 0.76, 0.8, 0.78, 0.32,
        0.57, 0.82, 0.56, 0.32, 0.64, 0.89, 0.63, 0.33, 0.72, 0.84, 0.52, 0.31, 0.22, 0.73, 0.47,
        0.21, 0.12, 0.06, 0.01, 0.0, 0.01, 0.18, 0.03, 0.0, 0.0, 0.0, 0.0,
      ]}
    />
  )
}
```
