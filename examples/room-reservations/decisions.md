# Room reservation decisions

Current behavior and run instructions: [AGENTS.md](AGENTS.md). Historical rationale and evidence: [browsing](../../docs/room-browsing-experiment.md), [reservation slice](../../docs/reservation-slice.md), [semantic review](../../docs/semantic-review-pr15-pr16.md).

## Current decisions

| Decision | Rationale / boundary | Origin / evidence |
| --- | --- | --- |
| A01 — Small synthetic room directory; three rooms | Familiar domain; no real facilities or sensitive data. | [PR #1](https://github.com/JasonMore/intent-kit/pull/1) |
| A02 — Dependency-free Node/browser implementation; Node 24+ for SQLite | Static browsing initially needed no framework; built-in SQLite later supports persistence. Other evaluated stack alternatives unknown. | [PR #1](https://github.com/JasonMore/intent-kit/pull/1), [PR #10](https://github.com/JasonMore/intent-kit/pull/10) |
| A03 — Availability derived from stored reservations | Maintainer chose real reservation-backed state over repeating illustrative occupied periods; preserve browsing where practical. | [PR #10](https://github.com/JasonMore/intent-kit/pull/10) |
| A04 — Half-open intervals; start precedes end; same-room confirmed bookings cannot overlap | Adjacent bookings allowed without conflict. | [PR #10](https://github.com/JasonMore/intent-kit/pull/10), [reservation record](../../docs/reservation-slice.md) |
| A05 — Shared local wall time, 9 AM–5 PM, any valid date including past dates; viewer-local initial date | One local context avoids a time-zone model; revisit for multi-zone users or expanded hours. Rationale for past dates not separately recorded. | [PR #10](https://github.com/JasonMore/intent-kit/pull/10), [current behavior](AGENTS.md) |
| A06 — SQLite persistence; immediate transaction serializes conflict check/write | Durable state across restarts with shared database and compatible locking; not a distributed guarantee. No automatic backup or access control. Revisit for independent databases or incompatible filesystem locking. Other storage alternatives unknown. | [PR #10](https://github.com/JasonMore/intent-kit/pull/10), [reservation record](../../docs/reservation-slice.md) |
| A07 — Immediate confirmation; no identity, cancellation, modification, authentication or external calendar | Keep slice focused; unsuitable for real facilities. Revisit when identity or cancellation required. | [PR #10](https://github.com/JasonMore/intent-kit/pull/10) |
| A08 — Report conflicts and validation errors; refresh availability after conflict | Other browsers can remain stale until refreshed. Server remains authoritative. | [PR #10](https://github.com/JasonMore/intent-kit/pull/10), [current behavior](AGENTS.md) |
| A09 — Quarter-hour endpoints, 30-minute minimum; prevent invalid durations in interface | Reconciles flexibility with minimum duration; permits offset starts and 45-minute bookings, not 15-minute bookings. Revisit if shorter bookings required. | [PR #17](https://github.com/JasonMore/intent-kit/pull/17), [PR #18](https://github.com/JasonMore/intent-kit/pull/18), [duration reconciliation](../../docs/reservation-slice.md#duration-reconciliation) |
| A10 — Validate minimum before acquiring write lock; valid end choices only; retain one-hour default | Avoid invalid selections and unnecessary lock acquisition; server independently enforces rule. | [PR #18](https://github.com/JasonMore/intent-kit/pull/18) |
| A11 — Isolated synthetic preview for interactive human verification | Static HTML cannot exercise backend; temporary preview can stop or lose data. No provider mandated. | [PR #1](https://github.com/JasonMore/intent-kit/pull/1), [PR #10](https://github.com/JasonMore/intent-kit/pull/10), [PR #18](https://github.com/JasonMore/intent-kit/pull/18) |

## Superseded or unselected decisions

| Prior choice | Disposition |
| --- | --- |
| Repeating illustrative occupied periods; no booking or persistence ([PR #1](https://github.com/JasonMore/intent-kit/pull/1)) | Superseded by A03/A06 in #10. Historical static display acceptance remains scoped. |
| Authenticated preview returned 401; GitHub Pages enablement returned 403; public revision-pinned static preview selected for browsing ([PR #1](https://github.com/JasonMore/intent-kit/pull/1)) | Historical preparation choices, not current provider requirements; static preview was unsuitable for stateful verification. |
| 30-minute grid ([PR #10](https://github.com/JasonMore/intent-kit/pull/10)) | Superseded by A09. Original rationale: small interface. |
| Permit 15-minute reservations ([PR #15](https://github.com/JasonMore/intent-kit/pull/15)) | Unmerged experimental proposal; not selected in reconciliation. |
| Retain 30-minute grid and add independent minimum ([PR #16](https://github.com/JasonMore/intent-kit/pull/16)) | Unmerged candidate; minimum incorporated by #18, grid superseded. |

## Evidence limits

PR #1 static acceptance and PR #10 stateful acceptance apply to their recorded scopes. #15/#16 individual checks and #17 failed experimental merge do not verify #18; see integrated revision evidence in the reservation record. #18 is merged; exact human interaction scope is not established here. No tests rerun for this backfill. Unknown historical alternatives remain unknown. Maintain this index with consequential changes.
