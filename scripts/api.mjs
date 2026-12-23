import ts from "typescript"
import { writeFile, readFile } from "node:fs/promises"

// Resolve the same public types as a consumer, including native props inherited
// by forwarded refs. Keep the catalog concise by documenting selected keys.
const file = "dist/index.d.ts"
const program = ts.createProgram([file], {
  strict: true,
  module: ts.ModuleKind.NodeNext,
  skipLibCheck: true,
})
const types = program.getTypeChecker()
const exports = types.getExportsOfModule(types.getSymbolAtLocation(program.getSourceFile(file)))
const catalog = await readFile("docs/catalog.ts", "utf8")
const api = {}
for (const [name, list] of Array.from(
  catalog.matchAll(/\[\s*"(\w+)",\s*icons\.\w+,\s*"[^"]+",\s*"[^"]+",\s*"([^"]+)"/g),
  (m) => [m[1], m[2]],
)) {
  const component = exports.find((x) => x.name === name)
  const signature = types.getTypeOfSymbol(component).getCallSignatures()[0]
  const props = types.getTypeOfSymbol(signature.parameters[0])
  api[name] = Object.fromEntries(
    list.split(" · ").map((key) => {
      const prop = props.getProperty(key)
      if (!prop) throw Error("Unknown prop: " + name + "." + key)
      const optional = !!(prop.flags & ts.SymbolFlags.Optional)
      const type = types
        .typeToString(types.getTypeOfSymbol(prop), undefined, ts.TypeFormatFlags.NoTruncation)
        .replace(/ \| undefined$/, "")
        .replace(/import\("[^"]+"\)\./g, "")
      return [key + (optional ? "?" : ""), type]
    }),
  )
}
if (
  Object.keys(api).length !==
  exports.filter(
    (x) =>
      !["Lens", "GlassProvider"].includes(x.name) &&
      types.getTypeOfSymbol(x).getCallSignatures().length,
  ).length
)
  throw Error("Catalog is missing components")
await writeFile("docs/api.json", JSON.stringify(api, null, 2) + "\n")
