// Entry point (Node 22, no dependencies, no network, deterministic).
// Writes the pillow's alibi byte-exact to /output/entry.txt
// (no trailing newline) and echoes it.

import { mkdirSync, writeFileSync } from "node:fs";
import { LINE, assertValid } from "./entry.ts";

function main(): void {
  assertValid(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  console.log(LINE);
}

main();
