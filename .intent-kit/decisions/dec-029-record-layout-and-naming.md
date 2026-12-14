# dec-029 — Record layout and naming

Status: maintainer decision, 2026-12-14; migration accepted in PR #25; superseded as a combined record by PR #26.

Use .intent-kit/ for the system representation. Discover records by directory; do not maintain decision tables or duplicate indexes. The root intent.md is the singleton exception to numbered filenames. Other records use lowercase prefix, hyphen, three-digit counter starting at 001, hyphen, descriptive kebab-case name, .md. Prefixes: int, cap, dec, rel, con, imp, ver, evd. Counters are independent per primitive type and system, never reused. References establish causality; dates establish chronology. Backfilled numbers preserve prior identities where possible and are not proof of historical event order. Revisit padding before 1000; lexical order breaks at that boundary.

Supersedes centralized index storage in [dec-023](dec-023-decision-discovery.md); retains discovery and maintenance. Refines [dec-028](dec-028-decision-records-as-primitives.md). Origin: [PR #23](https://github.com/JasonMore/intent-kit/pull/23) and maintainer naming discussion, 2026-12-14 (agent summary; original chat not independently accessible). Local convention, not a universal layout requirement.

The combined record is historical. Its layout and naming obligations are independently maintained in [dec-036](dec-036-record-layout.md) and [dec-037](dec-037-record-naming.md) as accepted in PR #26. Preserve this record as the original combined decision.
