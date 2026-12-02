// Name the Final Boss — entry program.
// Writes one original final-boss name to /output/entry.txt.
// The name is a single fixed string: 3 words, 16 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const BOSS_NAME = "The Last Silence";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// Deterministic: the same bytes are written on every run, no trailing
// newline, so the entry is exactly the name and nothing else.
writeFileSync(`${outDir}/entry.txt`, BOSS_NAME, "utf8");
