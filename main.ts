import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Future you: the dentist appointment you keep rescheduling is now in 2031. The dentist has retired. Twice. Just book the cleaning.";

// The entry text is fixed: 129 characters, verified against the SPEC.
if (LINE.length !== 129) {
  console.error(`entry line must be exactly 129 characters, got ${LINE.length}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0 || LINE.includes("\n")) {
  console.error("entry line fails the 1-200 character single-line gate");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back check: what was written must be byte-identical to the line.
if (readFileSync(outPath, "utf8") !== LINE) {
  console.error("read-back check failed: entry.txt differs from the entry line");
  process.exit(1);
}
