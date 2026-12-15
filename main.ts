// One spreadsheet formula that saves an hour: the sorted list of IDs that
// appear in column A but are missing from column B, in a single paste.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "Missing IDs, sorted.",
  "",
  "Google Sheets, paste in C2 (A2:A your list, B2:B reference):",
  '=IFERROR(SORT(UNIQUE(FILTER(A2:A,MAP(A2:A,LAMBDA(x,AND(x<>"",COUNTIF(B2:B,x)=0)))))),"All matched")',
  "",
  "Example (row 1 = headers):",
  "A orders | B paid | C result",
  "INV-104 | INV-101 | INV-102",
  "INV-101 | INV-104 | INV-105",
  "INV-102 | (blank) |",
  "INV-105 | |",
  "INV-102 | |",
  "C2 spills INV-102, INV-105: blank skipped, duplicate shown once, none missing = 'All matched'.",
  "",
  "When: orders vs payments, stock vs count: 'in A, not B?' - replaces an hour of VLOOKUP helper, filter, hand-sort.",
  "",
  "Checklist:",
  "- Ranges: start row 2 under headers; A audited, B reference; swapping flips it.",
  "- Text vs numbers: 00123 vs 123 may mismatch; format both alike, mind zeros/spaces.",
  "- Empty: A blanks skipped; a space is not blank, clean stray spaces.",
  "- Duplicates: UNIQUE collapses repeats (drop to keep); COUNTIF treats * ? as wildcards.",
  "- No match: IFERROR masks broken ranges too: test a known missing ID; keep below C2 empty or #REF!.",
];

const text: string = lines.join("\n") + "\n";
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
