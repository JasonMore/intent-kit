# dec-037 — Record naming

Status: established maintainer direction, 2026-12-14; extraction accepted in PR #26.

Use lowercase three-letter prefixes (int, cap, dec, rel, con, imp, ver, evd), independent three-digit counters starting at 001 per type and system, and descriptive kebab-case filenames. Never reuse identifiers. Keep root intent.md unnumbered. Record dates separately; use references for causality.

Rationale: simple identifiers and alphabetical order. Considered unpadded numbers (lexical sorting fails), date-based identifiers (longer and require collision handling), alphabetic length prefixes (unfamiliar), and four-digit padding. Three digits selected; revisit before 1000. Backfilled numbering does not prove historical chronology.

Supersedes the naming portion of [dec-029](dec-029-record-layout-and-naming.md). Origin: maintainer naming discussion on 2026-12-14, summarized by agent; [PR #25](https://github.com/JasonMore/intent-kit/pull/25). Original chat not independently accessible.
