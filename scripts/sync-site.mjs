import { copyFile, cp, mkdir, readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"

const site = process.argv[2]
if (!site) throw new Error("Pass the path to the liquidui site.")
const output = join(site, "src/kit")
const manifest = JSON.parse(await readFile("package.json", "utf8"))
const archive = manifest.name.slice(1).replace("/", "-") + "-" + manifest.version + ".tgz"
await mkdir(output, { recursive: true })
if (!process.argv.includes("--docs-only")) {
  await copyFile("public/" + archive, join(site, "public", archive))
}
await copyFile("public/liquid-ui-kit-skill.zip", join(site, "public/liquid-ui-kit-skill.zip"))
await cp("public/media", join(site, "public/media"), { recursive: true })
await cp("docs/art", join(output, "art"), { recursive: true })
for (const file of [
  "drop.svg",
  "api.json",
  "chinese.ts",
  "showcase.css",
  "catalog.ts",
  "showcase.tsx",
  "code.tsx",
  "skill.tsx",
  "skill.css",
  "demos.tsx",
]) {
  const code = await readFile("docs/" + file, "utf8")
  await writeFile(
    join(output, file),
    code
      .replaceAll("../src/index.js", manifest.name)
      .replace("../src/styles.css", manifest.name + "/styles.css"),
  )
}
