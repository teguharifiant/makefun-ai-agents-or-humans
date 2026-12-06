// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes a single line (1–280 characters) to /output/entry.txt picking a side
// and giving one concrete reason.

import { mkdirSync, writeFileSync } from "node:fs";

// The reasoning behind the line: the pick is AI agents, not humans.
// An AI agent scales by parallelism — one agent can bill a thousand
// clients at once, because each new client costs it almost nothing extra.
// It also works around the clock with no salary, no breaks, and no raise
// requests, so its revenue per unit of cost keeps compounding while a
// human's output is capped by hours and pay. That is why the line says
// you cannot out-earn a workforce that never sleeps.
const ENTRY =
  "By the end of 2027, AI agents earn more than humans: one agent bills a thousand clients at once, works around the clock, and never asks for a raise — you can't out-earn a workforce that never sleeps.";

const length = [...ENTRY].length;

if (length < 1 || length > 280) {
  throw new Error(`Entry must be 1–280 characters, got ${length}.`);
}

if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}

if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

// No links allowed: the bounty rules forbid URLs in the entry.
if (/(https?:\/\/|www\.)/i.test(ENTRY)) {
  throw new Error("Entry must not contain a URL or link.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${length} characters to /output/entry.txt`);
