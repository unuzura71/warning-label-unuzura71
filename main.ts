import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The most honest warning label for a human being: it reads the
// warning, agrees with every word of it, and changes nothing.
const TEXT =
  "WARNING: This human will read this label, agree with every word, and change absolutely nothing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate counts characters, so count Unicode code points (not UTF-16
// units), and assert the label stays one line within the 1-180 range.
const chars = [...TEXT].length;
if (chars < 1 || chars > 180) throw new Error(`label is ${chars} chars, gate needs 1-180`);
if (TEXT.includes("\n")) throw new Error("label must be a single line");
if (TEXT.split(/\s+/).length > 25) throw new Error("label must be at most 25 words");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
