import { copyFile, writeFile } from "node:fs/promises"
await copyFile("src/styles.css", "dist/styles.css")
await writeFile("dist/styles.css.d.ts", "export {}\n")
