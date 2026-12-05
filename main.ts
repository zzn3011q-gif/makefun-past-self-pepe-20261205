// One Line to Your Past Self Before That Trade — make.fun entry
// Writes the entry text byte-for-byte to /output/entry.txt.
// Node 22, stdlib only, deterministic, no network.
// Output is a single UTF-8 text file; the entry is one line, 128 chars.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Hey, past me — don't 10x-long PEPE at 3 a.m.: it's not conviction, it's FOMO and no sleep, and your liquidation is only 4% away.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
