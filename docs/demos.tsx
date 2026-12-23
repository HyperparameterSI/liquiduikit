import { useState } from "react"
import {
  Plus,
  Check,
  Heart,
  Home,
  Compass,
  Bell,
  User,
  Volume2,
  VolumeX,
  Share,
  Sun,
  Cloud,
  Moon,
  Bookmark,
  Trash2,
  Copy,
  Inbox,
  Layers,
  Send,
  Star,
  Ellipsis,
  Settings,
  Mail,
  ArrowUp,
  ChevronDown,
} from "lucide-react"
import {
  Button,
  Switch,
  RangeSlider,
  Slider,
  SearchInput,
  Dock,
  SegmentedControl,
  IconButton,
  ButtonGroup,
  Checkbox,
  RadioGroup,
  Toggle,
  ToggleGroup,
  Rating,
  Input,
  Textarea,
  Field,
  NumberField,
  PasswordInput,
  PinInput,
  ColorPicker,
  DatePicker,
  Select,
  Combobox,
  Tabs,
  Breadcrumb,
  Pagination,
  Steps,
  DropdownMenu,
  Dialog,
  Popover,
  Sheet,
  Drawer,
  Tooltip,
  Toast,
  Command,
  Glass,
  Card,
  Avatar,
  AvatarGroup,
  Badge,
  Chip,
  Kbd,
  Progress,
  ProgressRing,
  Spinner,
  Skeleton,
  Separator,
  Carousel,
  Table,
  Collapsible,
  Accordion,
  ScrollArea,
  Alert,
  Empty,
  AspectRatio,
} from "../src/index.js"

export function ButtonDemo() {
  const [added, set] = useState(false)
  return (
    <Button size="lg" onClick={() => set(!added)}>
      {added ? <Check size={22} /> : <Plus size={22} />}
      {added ? "Added" : "Add new"}
    </Button>
  )
}
export function SwitchDemo() {
  return <Switch aria-label="Notifications" size="lg" defaultChecked />
}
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
export function SearchInputDemo() {
  return (
    <SearchInput
      aria-label="Search"
      placeholder="Search..."
      style={{ width: "82%", maxWidth: 270 }}
    />
  )
}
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
export function SegmentedControlDemo() {
  return (
    <SegmentedControl
      aria-label="Period"
      items={["Day", "Week", "Month"].map((label) => ({ label, value: label }))}
    />
  )
}
export function IconButtonDemo() {
  const [liked, set] = useState(false)
  return (
    <IconButton size="lg" aria-label="Favorite" aria-pressed={liked} onClick={() => set(!liked)}>
      <Heart fill={liked ? "currentColor" : "none"} />
    </IconButton>
  )
}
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
export function CheckboxDemo() {
  return (
    <label style={{ display: "flex", gap: 10, alignItems: "center" }}>
      <Checkbox defaultChecked />
      Remember me
    </label>
  )
}
export function RadioGroupDemo() {
  return (
    <RadioGroup
      aria-label="Plan"
      defaultValue="Pro"
      items={["Free", "Pro", "Team"].map((label) => ({ label, value: label }))}
    />
  )
}
export function ToggleDemo() {
  return (
    <Toggle>
      <Bookmark size={17} />
      Bookmark
    </Toggle>
  )
}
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
export function RatingDemo() {
  return <Rating aria-label="Rating" defaultValue={4} />
}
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
export function TextareaDemo() {
  return <Textarea aria-label="Message" placeholder="Write a message…" />
}
export function FieldDemo() {
  return (
    <Field label="Username" hint="Choose a public name.">
      <Input placeholder="@liquid" />
    </Field>
  )
}
export function NumberFieldDemo() {
  return <NumberField aria-label="Quantity" min={1} max={20} defaultValue={3} />
}
export function PasswordInputDemo() {
  return <PasswordInput aria-label="Password" placeholder="Password" />
}
export function PinInputDemo() {
  return <PinInput aria-label="Verification code" defaultValue="28" />
}
export function ColorPickerDemo() {
  return (
    <form>
      <ColorPicker aria-label="Accent" name="accent" defaultValue="#56baff" />
    </form>
  )
}
export function DatePickerDemo() {
  return (
    <form>
      <DatePicker aria-label="Departure" name="departure" defaultValue="2026-09-18" />
    </form>
  )
}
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
export function PaginationDemo() {
  return <Pagination count={9} defaultPage={2} />
}
export function StepsDemo() {
  return <Steps current={1} items={["Account", "Details", "Review"]} />
}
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
export function TooltipDemo() {
  return (
    <Tooltip content="More options">
      <Ellipsis size={32} />
    </Tooltip>
  )
}
export function ToastDemo() {
  const [open, set] = useState(false)
  return open ? (
    <Toast onOpenChange={set}>Saved to library</Toast>
  ) : (
    <Button onClick={() => set(true)}>Show toast</Button>
  )
}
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
export function GlassDemo() {
  return (
    <Glass radius={32} style={{ padding: "28px 44px" }}>
      <Layers size={36} />
    </Glass>
  )
}
export function CardDemo() {
  return (
    <Card title="San Francisco" style={{ width: 210 }}>
      <Sun size={24} />
      22° · Clear skies
    </Card>
  )
}
export function AvatarDemo() {
  return <Avatar size={72} alt="River Hayes" />
}
export function AvatarGroupDemo() {
  return (
    <AvatarGroup limit={3}>
      {["Ava", "Lea", "Leo", "Kai", "Bo"].map((alt) => (
        <Avatar key={alt} alt={alt} />
      ))}
    </AvatarGroup>
  )
}
export function BadgeDemo() {
  return (
    <Badge>
      <Star fill="currentColor" size={14} />
      Featured
    </Badge>
  )
}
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
export function ProgressDemo() {
  return <Progress aria-label="Upload" value={68} />
}
export function ProgressRingDemo() {
  return <ProgressRing aria-label="Storage" value={72} />
}
export function SpinnerDemo() {
  return <Spinner aria-label="Loading" style={{ fontSize: 28 }} />
}
export function SkeletonDemo() {
  return (
    <div style={{ display: "grid", gap: 10, width: 170 }}>
      <Skeleton />
      <Skeleton style={{ width: "65%" }} />
    </div>
  )
}
export function SeparatorDemo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      Design
      <Separator vertical />
      Code
    </div>
  )
}
export function CarouselDemo() {
  return (
    <Carousel aria-label="Destinations">
      <span>Oslo</span>
      <span>Hanoi</span>
      <span>Berlin</span>
    </Carousel>
  )
}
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
export function CollapsibleDemo() {
  return (
    <Collapsible title="Details" style={{ width: 210 }}>
      Built with React.
    </Collapsible>
  )
}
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
export function ScrollAreaDemo() {
  return (
    <ScrollArea aria-label="Cities" style={{ maxHeight: 134, width: 190 }}>
      {["Paris", "Tokyo", "Seattle", "Montreal", "Seoul", "London", "Milan"].map((name) => (
        <span key={name}>{name}</span>
      ))}
    </ScrollArea>
  )
}
export function AlertDemo() {
  return <Alert title="Update complete">All files are up to date.</Alert>
}
export function EmptyDemo() {
  return (
    <Empty title="No messages" icon={<Inbox />}>
      Your inbox is clear.
    </Empty>
  )
}
export function AspectRatioDemo() {
  return (
    <AspectRatio ratio={16 / 9} style={{ width: 185 }}>
      <Glass style={{ display: "grid", placeItems: "center", height: "100%" }}>16 : 9</Glass>
    </AspectRatio>
  )
}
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
