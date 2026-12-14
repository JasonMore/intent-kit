# dec-036 — Record layout

Status: established maintainer direction, 2026-12-14; extraction accepted in PR #26.

Use .intent-kit/ for Intent Kit's system representation, with independent primitive directories. Discover records directly; do not maintain duplicate decision tables or indexes. Other systems may choose their own representation.

Rationale: duplicated navigation creates drift. Supersedes the layout portion of [dec-029](dec-029-record-layout-and-naming.md); preserves the discovery obligation in [dec-023](dec-023-decision-discovery.md). Naming is independent: [dec-037](dec-037-record-naming.md).

Origin: [PR #23](https://github.com/JasonMore/intent-kit/pull/23), [PR #25](https://github.com/JasonMore/intent-kit/pull/25) and maintainer discussion on 2026-12-14.
