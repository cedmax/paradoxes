import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import type { CollectionEntry } from "astro:content"
import { pathEntryUrl, readingPaths } from "./reading-paths.ts"

const entry = (id: string, variantOf?: string) =>
  ({ id, data: { variantOf } }) as CollectionEntry<"entries">

// Every entry file, with just the field the paths read.
const dir = new URL("../content/entries/", import.meta.url)
const all = readdirSync(dir)
  .filter((file) => file.endsWith(".md"))
  .map((file) => {
    const text = readFileSync(new URL(file, dir), "utf8")
    return entry(file.slice(0, -3), text.match(/^variantOf: "?([^"\n]+)"?$/m)?.[1])
  })

test("every path step names an existing non-variant entry", () => {
  const paths = readingPaths(all)
  assert.equal(paths.length, 5)
  for (const path of paths) {
    assert(path.steps.length >= 2, path.id)
    assert(
      path.steps.every(({ reason }) => reason.trim()),
      path.id,
    )
  }
  const start = paths.find((path) => path.id === "start-here")
  assert(start)
  assert.equal(pathEntryUrl(start, 1), "/entries/ship-of-theseus/?path=start-here")
})

test("a missing, unpublished or variant step fails loudly instead of dropping the path", () => {
  assert.throws(
    () => readingPaths(all.filter((e) => e.id !== "liar-paradox")),
    /start-here.*liar-paradox/,
  )
  assert.throws(
    () => readingPaths(all.map((e) => (e.id === "liar-paradox" ? entry(e.id, "other") : e))),
    /liar-paradox.*variant/,
  )
})
