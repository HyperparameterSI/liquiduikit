import { execFileSync } from "node:child_process"
import { copyFile, mkdir, mkdtemp, readFile, rm, utimes, writeFile } from "node:fs/promises"
import { resolve } from "node:path"
import { createServer } from "vite"

// Use exactly the snippets that the gallery displays and the public API test compiles.
const name = "liquid-ui-kit"
const skill = "skills/" + name
const manifest = JSON.parse(await readFile("package.json", "utf8"))
const archive = manifest.name.slice(1).replace("/", "-") + "-" + manifest.version + ".tgz"
const server = await createServer({
  server: { middlewareMode: true, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})
try {
  const { catalog } = await server.ssrLoadModule("/docs/catalog.ts")
  const sections = catalog.map(({ name, zh, description, props, source }) => {
    const fields = Object.entries(props).map(([key, type]) => `- \`${key}: ${type}\``)
    return [
      `## ${name} · ${zh}`,
      description,
      fields.join("\n"),
      "```tsx\n" + source + "\n```",
    ].join("\n\n")
  })
  const heading = `# ${manifest.name} ${manifest.version}\n\nGenerated from the gallery and public types. Each example is independent.\n\n`
  await writeFile(skill + "/references/components.md", heading + sections.join("\n\n") + "\n")
} finally {
  await server.close()
}

// Bundle a self-contained download. Keep binaries out of the source skill.
const stage = await mkdtemp(".pnpm-store/kit-skill-")
try {
  const files = {
    "SKILL.md": skill + "/SKILL.md",
    "agents/openai.yaml": skill + "/agents/openai.yaml",
    "references/components.md": skill + "/references/components.md",
    ["assets/" + archive]: "public/" + archive,
    LICENSE: "LICENSE",
  }
  for (const [target, from] of Object.entries(files)) {
    const out = resolve(stage, name, target)
    await mkdir(resolve(out, ".."), { recursive: true })
    await copyFile(from, out)
    await utimes(out, 946684800, 946684800)
  }
  const zip = name + "-skill.zip"
  if (process.platform === "win32") {
    execFileSync("tar", ["-acf", zip, name], { cwd: stage })
  } else {
    execFileSync("zip", ["-qX", zip, ...Object.keys(files).map((file) => name + "/" + file)], {
      cwd: stage,
      env: { ...process.env, TZ: "UTC" },
    })
  }
  await copyFile(resolve(stage, zip), "public/" + zip)
} finally {
  await rm(stage, { recursive: true, force: true })
}
