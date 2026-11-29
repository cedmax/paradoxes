import type { Status } from "./status"

export const claimFramings = [
  "tension",
  "correction",
  "positions",
  "model",
  "expectation",
] as const
type ClaimFraming = (typeof claimFramings)[number]

type ClaimFields = { status: Status; claimFraming?: ClaimFraming; claimC?: string }

type ClaimLayout = {
  labels: string[]
  // The word between each pair of neighbouring claims, one fewer than the labels.
  joiners: string[]
}

// Status describes how the paradox ends; framing describes how its claims clash.
export const claimLayout = ({ status, claimFraming, claimC }: ClaimFields): ClaimLayout => {
  if (claimC) {
    return { labels: ["Seems true", "Seems true", "Seems true"], joiners: ["and", "but"] }
  }

  const framing =
    claimFraming ?? (status === "explained" || status === "defused" ? "correction" : "tension")

  switch (framing) {
    case "correction":
      return { labels: ["Seems true", "Is true"], joiners: ["but"] }
    case "positions":
      return { labels: ["One view", "The other view"], joiners: ["or"] }
    case "model":
      return { labels: ["Theory says", "Observation shows"], joiners: ["but"] }
    case "expectation":
      return { labels: ["We'd expect", "What we find"], joiners: ["but"] }
    case "tension":
      return { labels: ["Seems true", "Also seems true"], joiners: ["but"] }
  }
}

// The claims of an argument that are set, in order, with their labels.
export const claimsOf = (d: ClaimFields & { claimA: string; claimB: string }) => {
  const { labels } = claimLayout(d)
  return [d.claimA, d.claimB, ...(d.claimC ? [d.claimC] : [])].map((text, i) => ({
    label: labels[i],
    text,
  }))
}
