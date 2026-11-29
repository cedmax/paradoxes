import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import type { CollectionEntry } from "astro:content"
import { nextEntries, starterEntries } from "./recommendations.ts"

type Entry = CollectionEntry<"entries">
const entry = (id: string, chapter = "probability", variantOf?: string) =>
  ({ id, data: { chapter, variantOf } }) as Entry

// Every entry file, with just the fields the recommendations read.
const dir = new URL("../content/entries/", import.meta.url)
const all = readdirSync(dir)
  .filter((file) => file.endsWith(".md"))
  .map((file) => {
    const text = readFileSync(new URL(file, dir), "utf8")
    const field = (name: string) =>
      text.match(new RegExp(`^${name}: "?([^"\\n]+)"?$`, "m"))?.[1]
    return entry(file.slice(0, -3), field("chapter"), field("variantOf"))
  })

test("every pick names an existing non-variant entry, and every entry gets three", () => {
  assert.equal(starterEntries(all).length, 3)
  for (const current of all) {
    const next = nextEntries(current, all)
    assert.equal(next.length, 3, current.id)
    assert.equal(new Set(next.map(({ entry }) => entry.id)).size, 3, current.id)
    assert(
      next.every(({ entry, reason }) => entry.id !== current.id && reason.length > 0),
      current.id,
    )
  }
})

test("a missing or unpublished pick fails loudly instead of disappearing", () => {
  const withoutMonty = all.filter((e) => e.id !== "monty-hall-problem")
  assert.throws(() => starterEntries(withoutMonty), /monty-hall-problem/)
  assert.throws(
    () => nextEntries(entry("birthday-paradox"), withoutMonty),
    /monty-hall-problem/,
  )
})

test("a pick that has become a variant fails loudly", () => {
  const variant = all.map((e) =>
    e.id === "ship-of-theseus" ? entry(e.id, "identity", "other-entry") : e,
  )
  assert.throws(() => starterEntries(variant), /ship-of-theseus.*variant/)
})
