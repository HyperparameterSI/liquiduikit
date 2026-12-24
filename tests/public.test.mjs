import test from "node:test"
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { resolve } from "node:path"
import ts from "typescript"
import { createServer } from "vite"
import { createElement as h } from "react"
import { renderToString } from "react-dom/server"
import * as kit from "@liquiduikit/react"

test("the entry is a named client boundary and can render without a DOM", async () => {
  const entry = await readFile("dist/index.js", "utf8")
  assert.match(entry, /^"use client"/)
  assert.doesNotMatch(entry, /export \*/)
  assert.match(
    renderToString(h(kit.GlassProvider, null, h(kit.Button, { loading: true }, "Save"))),
    /disabled/,
  )
  assert.match(renderToString(h(kit.Slider, { defaultValue: 33 })), /value="33"/)
})

test("every public component has a rendering example and a valid copyable TSX snippet", async () => {
  const server = await createServer({
    cacheDir: "node_modules/.vite-tests",
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  try {
    const { catalog } = await server.ssrLoadModule("/docs/catalog.ts")
    const names = Object.keys(kit)
      .filter((k) => !["Lens", "GlassProvider"].includes(k))
      .sort()
    assert.deepEqual(catalog.map((c) => c.name).sort(), names)
    const files = new Map()
    for (const item of catalog) {
      assert.ok(renderToString(h(item.Demo)).length > 0, item.name)
      assert.ok(Object.keys(item.props).length)
      files.set(resolve("tests", item.name + ".tsx"), item.source)
    }
    const options = {
      noEmit: true,
      strict: true,
      noUnusedLocals: true,
      skipLibCheck: true,
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.NodeNext,
      target: ts.ScriptTarget.ES2022,
    }
    const host = ts.createCompilerHost(options)
    const read = host.readFile
    host.readFile = (file) => files.get(file) ?? read(file)
    const program = ts.createProgram([...files.keys()], options, host)
    const errors = ts.getPreEmitDiagnostics(program)
    assert.equal(ts.formatDiagnostics(errors, host), "")
  } finally {
    await server.close()
  }
})

test("the frosted finish is SSR safe, scoped and overridable", () => {
  const html = renderToString(
    h(
      kit.GlassProvider,
      { finish: "frosted" },
      h(kit.Glass, null, h(kit.Button, null, "Download")),
      h(kit.Button, { finish: "clear" }, "Clear"),
      h(kit.GlassProvider, { finish: "clear" }, h(kit.Button, null, "Nested")),
    ),
  )
  assert.equal(html.match(/lg-frosted/g)?.length, 2)
  assert.doesNotMatch(html, / finish=/)
  assert.match(html, /lg-frost-label/)
  assert.doesNotMatch(renderToString(h(kit.Button, null, "Default")), /lg-frosted/)
})
