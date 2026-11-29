import assert from "node:assert/strict"
import { test } from "node:test"
import { claimLayout, claimsOf } from "./claims.ts"

test("resolution status supplies only the default pair framing", () => {
  for (const status of ["explained", "defused"] as const) {
    assert.deepEqual(claimLayout({ status }), {
      labels: ["Seems true", "Is true"],
      joiners: ["but"],
    })
  }
  for (const status of ["disputed", "unreconciled"] as const) {
    assert.deepEqual(claimLayout({ status }), {
      labels: ["Seems true", "Also seems true"],
      joiners: ["but"],
    })
  }
})

test("explicit framing takes precedence over status", () => {
  assert.deepEqual(claimLayout({ status: "unreconciled", claimFraming: "correction" }), {
    labels: ["Seems true", "Is true"],
    joiners: ["but"],
  })
  assert.deepEqual(claimLayout({ status: "explained", claimFraming: "tension" }), {
    labels: ["Seems true", "Also seems true"],
    joiners: ["but"],
  })
  assert.deepEqual(claimLayout({ status: "disputed", claimFraming: "positions" }), {
    labels: ["One view", "The other view"],
    joiners: ["or"],
  })
  assert.deepEqual(claimLayout({ status: "defused", claimFraming: "model" }), {
    labels: ["Theory says", "Observation shows"],
    joiners: ["but"],
  })
  assert.deepEqual(claimLayout({ status: "disputed", claimFraming: "expectation" }), {
    labels: ["We'd expect", "What we find"],
    joiners: ["but"],
  })
})

test("triads preserve all three claims and the two joining words", () => {
  const entry = { status: "disputed", claimA: "A", claimB: "B", claimC: "C" } as const
  assert.deepEqual(claimLayout(entry), {
    labels: ["Seems true", "Seems true", "Seems true"],
    joiners: ["and", "but"],
  })
  assert.deepEqual(claimsOf(entry), [
    { label: "Seems true", text: "A" },
    { label: "Seems true", text: "B" },
    { label: "Seems true", text: "C" },
  ])
  assert.deepEqual(claimsOf({ status: "disputed", claimA: "A", claimB: "B" }), [
    { label: "Seems true", text: "A" },
    { label: "Also seems true", text: "B" },
  ])
})
