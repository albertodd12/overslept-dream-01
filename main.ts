// The Funniest Excuse You Overslept With — entry program (Node 22).
// The dream did the whole morning routine; waking up felt like a rerun.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't oversleep; I attended a very convincing dream where I'd already gotten up and made coffee.";

// Gate guard: UTF-8 text of 1-120 characters, one line.
if (LINE.trim().length === 0 || LINE.length > 120) {
  throw new Error(`entry.txt would fail the gate: ${LINE.length} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry.txt would fail the gate: not one line");
}
if (!LINE.includes("convincing dream")) {
  throw new Error("entry.txt would fail the brief: dream beat missing");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; // judge reads entry.txt here
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
