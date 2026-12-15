# Notes

## Choice of formula

Reconciling two ID lists is the classic hour-eater: a VLOOKUP helper
column, filter the errors, sort, de-duplicate, repeat next week. The
entry collapses that into one paste-ready Google Sheets formula:

- `MAP` + `LAMBDA` tests every cell of A on its own: non-blank and
  `COUNTIF(B2:B, x) = 0`, i.e. absent from the reference list.
- `FILTER` keeps only the missing IDs, `UNIQUE` collapses repeats,
  `SORT` orders them, and `IFERROR` turns FILTER's no-match error
  into a readable "All matched".

## Example check

A = INV-104, INV-101, INV-102, INV-105, INV-102 and
B = INV-101, INV-104, blank. Missing from B: INV-102 (twice, shown
once) and INV-105, so the spill from C2 is INV-102 then INV-105,
exactly as the entry states. This was also simulated in Python
against the same inputs during the build.

## Checklist traps

Each checklist line is a real failure mode: swapped ranges answer
the opposite question; 00123 vs 123 type/leading-zero mismatches;
a space-only cell is not blank so it survives the `x<>""` test;
COUNTIF reads `*` and `?` in an ID as wildcards; IFERROR also masks
genuinely broken ranges, hence the known-missing-ID sanity test;
and a blocked spill range raises #REF!.

## Output handling

The kit has no starter file; its rules say the program writes one
text to `/output/entry.txt` (UTF-8, 1-1000 characters). `main.ts`
honours `MAKEFUN_OUTPUT_DIR` when set and otherwise writes to
`/output`, creating the directory first. The entry text is plain
ASCII, so character count and byte count are identical.
