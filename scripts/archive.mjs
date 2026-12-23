import { mkdir } from "node:fs/promises"
import { execFileSync } from "node:child_process"
await mkdir("public", { recursive: true })
execFileSync(
  "npm",
  [
    "pack",
    "--ignore-scripts",
    "--pack-destination",
    "public",
    "--cache",
    ".pnpm-store/npm",
    "--silent",
  ],
  { stdio: "inherit" },
)
