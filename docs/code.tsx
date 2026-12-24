import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"
import { Lens } from "../src/index.js"

export type T = (en: string, zh: string) => string

export function Code({
  children,
  t,
  title,
  copyLabel,
}: {
  children: string
  t: T
  title?: string
  copyLabel?: string
}) {
  const [state, set] = useState("")
  useEffect(() => {
    if (state) {
      const id = setTimeout(() => set(""), 2000)
      return () => clearTimeout(id)
    }
  }, [state])
  const ref = useRef<HTMLElement>(null)
  return (
    <div className="kit-code kit-pane">
      <Lens blur={14} refraction={0.45} highlight={false} />
      {title && <span className="kit-code-title">{title}</span>}
      <button
        aria-live="polite"
        className="kit-action"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(children)
            set("copied")
          } catch {
            window.getSelection()?.selectAllChildren(ref.current!)
            set("select")
          }
        }}
      >
        {state === "copied" ? <Check /> : <Copy />}
        {state === "copied"
          ? t("Copied", "已复制")
          : state === "select"
            ? t("Press ⌘/Ctrl+C", "按 ⌘/Ctrl+C")
            : (copyLabel ?? t("Copy", "复制"))}
      </button>
      <pre className="liquid-scrollable" tabIndex={0}>
        <code ref={ref}>{children}</code>
      </pre>
    </div>
  )
}
