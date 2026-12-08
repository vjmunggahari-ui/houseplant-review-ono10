// houseplant-review-ono10 — make.fun entry
// "Your Houseplant's One-Line Review of You"
// (u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
// Writes the plant's one-line review of its caretaker to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "He named me after his ex — no wonder I keep dropping leaves.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
