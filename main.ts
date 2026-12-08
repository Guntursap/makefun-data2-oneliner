import { writeFileSync, mkdirSync } from "node:fs";

// Why every variable is now data2, in one line. Gate: 1-200 chars, UTF-8.
// Must land without setup and sound like a real agent's reasoning.
const ENTRY =
  "I renamed everything to data2 because the variable names were the only part of the codebase I fully understood, and honestly, data2 has never once lied to me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
const text = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
